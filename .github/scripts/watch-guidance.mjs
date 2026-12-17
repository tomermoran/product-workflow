// The guidance watcher: fetches the sources in watch/sources.json, compares
// them with the last snapshot and writes a Markdown report of what changed.
// No AI involved; the weekly triage reads the report.
//
// Usage: node watch-guidance.mjs <sources.json> <state-dir> <report.md>
// The state directory holds state.json and pages/<id>.md. A first run only
// records a baseline. The report file is written only when something changed.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PER_SOURCE_LIMIT = 6000;
const REPORT_LIMIT = 60000;
const FAILURES_BEFORE_REPORT = 3;

// Docs pages carry a front-matter block and an index note that aren't content.
export function normalizePage(text) {
  let body = text.replace(/\r\n/g, "\n");
  body = body.replace(/^---\n[\s\S]*?\n---\n/, "");
  body = body.replace(/^> ## Documentation Index\n(?:>.*\n)*/m, "");
  return body.replace(/[ \t]+$/gm, "").trim() + "\n";
}

// Changelog entries are a bold version on its own line, then the notes.
export function parseChangelog(text) {
  const lines = normalizePage(text).split("\n");
  const entries = [];
  for (const line of lines) {
    const match = line.match(/^\*\*(\d+\.\d+\.\d+)\*\*\s*$/);
    if (match) entries.push({ version: match[1], lines: [] });
    else if (entries.length) entries.at(-1).lines.push(line);
  }
  return entries.map(({ version, lines: body }) => ({ version, text: body.join("\n").trim() }));
}

export function extractLinks(html, pattern, base) {
  const found = new Set();
  for (const match of html.matchAll(/href="([^"#?]+)/g)) {
    const href = match[1];
    const pathname = href.startsWith("http") ? new URL(href).pathname : href;
    if (new RegExp(`^${pattern}/?$`).test(pathname)) found.add(new URL(pathname, base).href);
  }
  return [...found].sort();
}

// Changed lines between two texts, via git's diff.
export function diffText(before, after) {
  const dir = mkdtempSync(path.join(tmpdir(), "watch-diff-"));
  try {
    writeFileSync(path.join(dir, "before"), before);
    writeFileSync(path.join(dir, "after"), after);
    let output = "";
    try {
      execFileSync("git", ["diff", "--no-index", "--no-color", "--unified=1", "before", "after"], { cwd: dir, encoding: "utf8" });
    } catch (error) {
      output = error.stdout ?? "";
    }
    return output
      .split("\n")
      .filter((line) => !/^(diff |index |--- |\+\+\+ )/.test(line))
      .map((line) => (line.startsWith("@@") ? "…" : line))
      .join("\n")
      .trim();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function cap(text, limit) {
  return text.length <= limit ? text : `${text.slice(0, limit)}\n… (cut; see the source for the rest)`;
}

// Compares one fetched source with its previous state.
// Returns the new state and a Markdown section, or null when nothing changed.
export function compare(source, fetched, previous) {
  const title = `### ${source.id}\n${source.url ?? `https://github.com/${source.repo}/releases`}\n`;
  if (source.kind === "page") {
    const text = normalizePage(fetched);
    if (previous == null || previous === text) return { state: text, section: null };
    const diff = diffText(previous, text);
    return { state: text, section: diff ? `${title}\n\`\`\`diff\n${cap(diff, PER_SOURCE_LIMIT)}\n\`\`\`\n` : null };
  }
  if (source.kind === "changelog") {
    const entries = parseChangelog(fetched);
    const versions = entries.map((entry) => entry.version);
    if (previous == null) return { state: versions.slice(0, 300), section: null };
    const seen = new Set(previous);
    const fresh = entries.filter((entry) => !seen.has(entry.version));
    const state = [...new Set([...versions, ...previous])].slice(0, 300);
    if (!fresh.length) return { state, section: null };
    const notes = fresh.map((entry) => `**${entry.version}**\n${entry.text}`).join("\n\n");
    return { state, section: `${title}\n${cap(notes, PER_SOURCE_LIMIT)}\n` };
  }
  if (source.kind === "links") {
    const links = extractLinks(fetched, source.pattern, source.url);
    if (previous == null) return { state: links, section: null };
    const seen = new Set(previous);
    const fresh = links.filter((link) => !seen.has(link));
    const state = [...new Set([...previous, ...links])].sort();
    return { state, section: fresh.length ? `${title}\nNew:\n${fresh.map((link) => `- ${link}`).join("\n")}\n` : null };
  }
  if (source.kind === "github-releases") {
    const releases = JSON.parse(fetched).filter((release) => !release.draft);
    const tags = releases.map((release) => release.tag_name);
    if (previous == null) return { state: tags, section: null };
    const seen = new Set(previous);
    const fresh = releases.filter((release) => !seen.has(release.tag_name));
    const state = [...new Set([...tags, ...previous])].slice(0, 200);
    if (!fresh.length) return { state, section: null };
    const notes = fresh.map((release) => `**${release.name || release.tag_name}**\n${cap(release.body ?? "", 1500)}`).join("\n\n");
    return { state, section: `${title}\n${cap(notes, PER_SOURCE_LIMIT)}\n` };
  }
  throw new Error(`Unknown kind "${source.kind}" for ${source.id}`);
}

async function fetchSource(source) {
  const headers = { "user-agent": "product-workflow-guidance-watcher" };
  let url = source.url;
  if (source.kind === "github-releases") {
    url = `https://api.github.com/repos/${source.repo}/releases?per_page=20`;
    headers.accept = "application/vnd.github+json";
    if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const response = await fetch(url, { headers, redirect: "follow", signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
}

async function main([sourcesFile, stateDir, reportFile]) {
  const { sources } = JSON.parse(readFileSync(sourcesFile, "utf8"));
  const statePath = path.join(stateDir, "state.json");
  const pagesDir = path.join(stateDir, "pages");
  mkdirSync(pagesDir, { recursive: true });
  const state = existsSync(statePath) ? JSON.parse(readFileSync(statePath, "utf8")) : { sources: {} };
  const sections = [];

  for (const source of sources) {
    const entry = (state.sources[source.id] ??= { failures: 0 });
    const pageFile = path.join(pagesDir, `${source.id}.md`);
    const previous = source.kind === "page" ? (existsSync(pageFile) ? readFileSync(pageFile, "utf8") : null) : (entry.data ?? null);
    try {
      const result = compare(source, await fetchSource(source), previous);
      if (source.kind === "page") writeFileSync(pageFile, result.state);
      else entry.data = result.state;
      entry.failures = 0;
      entry.checkedAt = new Date().toISOString();
      if (result.section) sections.push(result.section);
      console.log(`${source.id}: ${result.section ? "changed" : previous == null ? "baseline" : "no change"}`);
    } catch (error) {
      entry.failures += 1;
      console.log(`${source.id}: failed (${error.message}), ${entry.failures} in a row`);
      if (entry.failures === FAILURES_BEFORE_REPORT) {
        sections.push(`### ${source.id}\nCouldn't be checked ${FAILURES_BEFORE_REPORT} days in a row (${error.message}). The source may have moved; update watch/sources.json.\n`);
      }
    }
  }

  writeFileSync(statePath, `${JSON.stringify(state, null, 2)}\n`);
  if (sections.length) {
    const day = new Date().toISOString().slice(0, 10);
    writeFileSync(reportFile, cap(`## Changes found on ${day}\n\n${sections.join("\n")}`, REPORT_LIMIT));
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
