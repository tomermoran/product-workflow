// Tests for the guidance watcher's comparison logic. No network.
import assert from "node:assert/strict";
import { test } from "node:test";
import { compare, extractLinks, normalizePage, parseChangelog } from "../.github/scripts/watch-guidance.mjs";

const page = (body) => `---\nagent: x\n---\n> ## Documentation Index\n> Fetch the index.\n\n# Title\n\n${body}\n`;
const changelog = (...versions) =>
  page(versions.map((version) => `**${version}**\nDecember 1, 2026\n- change in ${version}`).join("\n\n"));

test("normalizePage drops the front matter and index note", () => {
  assert.equal(normalizePage(page("Hello")), "# Title\n\nHello\n");
});

test("a page's first check is a quiet baseline", () => {
  const source = { id: "costs", kind: "page", url: "https://example.com/costs.md" };
  const first = compare(source, page("One"), null);
  assert.equal(first.section, null);
  assert.equal(compare(source, page("One"), first.state).section, null);
});

test("a changed page reports the changed lines", () => {
  const source = { id: "costs", kind: "page", url: "https://example.com/costs.md" };
  const { state } = compare(source, page("Opus costs $4"), null);
  const { section } = compare(source, page("Opus costs $5"), state);
  assert.match(section, /-Opus costs \$4/);
  assert.match(section, /\+Opus costs \$5/);
});

test("the changelog reports only versions it hasn't seen", () => {
  assert.deepEqual(parseChangelog(changelog("2.1.2", "2.1.1")).map((entry) => entry.version), ["2.1.2", "2.1.1"]);
  const source = { id: "cc", kind: "changelog", url: "https://example.com/changelog.md" };
  const { state } = compare(source, changelog("2.1.1"), null);
  const result = compare(source, changelog("2.1.2", "2.1.1"), state);
  assert.match(result.section, /2\.1\.2/);
  assert.doesNotMatch(result.section, /change in 2\.1\.1/);
  assert.equal(compare(source, changelog("2.1.2", "2.1.1"), result.state).section, null);
});

test("links are matched by pattern and new ones reported", () => {
  const html = (...slugs) => slugs.map((slug) => `<a href="/research/${slug}">x</a>`).join("") + '<a href="/news/other">y</a>';
  assert.deepEqual(extractLinks(html("a"), "/research/[a-z0-9-]+", "https://example.com/blog"), ["https://example.com/research/a"]);
  const source = { id: "blog", kind: "links", url: "https://example.com/blog", pattern: "/research/[a-z0-9-]+" };
  const { state } = compare(source, html("a"), null);
  const { section } = compare(source, html("a", "b"), state);
  assert.match(section, /research\/b/);
  assert.doesNotMatch(section, /research\/a\b/);
});

test("new GitHub releases are reported with their notes", () => {
  const source = { id: "kit", kind: "github-releases", repo: "o/r" };
  const releases = (...tags) => JSON.stringify(tags.map((tag) => ({ tag_name: tag, name: tag, body: `notes ${tag}` })));
  const { state } = compare(source, releases("v1"), null);
  const { section } = compare(source, releases("v2", "v1"), state);
  assert.match(section, /notes v2/);
  assert.doesNotMatch(section, /notes v1/);
});
