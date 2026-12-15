// Shared helpers for the flow hooks: find the project, read .flow/config.json.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export function readInput() {
  try {
    return JSON.parse(readFileSync(0, "utf8"));
  } catch {
    return {};
  }
}

export function projectRoot(input) {
  return process.env.CLAUDE_PROJECT_DIR ?? input.cwd ?? process.cwd();
}

// Returns the project's flow config, or null when the project hasn't adopted
// flow (no .flow/config.json). Hooks do nothing in that case.
export function loadConfig(root) {
  const file = path.join(root, ".flow", "config.json");
  if (!existsSync(file)) return null;
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    return { invalid: `.flow/config.json is not valid JSON: ${error.message}` };
  }
}

export function run(command, root) {
  return spawnSync(command, { cwd: root, encoding: "utf8", shell: true, maxBuffer: 64 * 1024 * 1024 });
}

export function git(args, root) {
  const r = spawnSync("git", args, { cwd: root, encoding: "utf8" });
  return r.status === 0 ? r.stdout : null;
}

export function block(reason) {
  console.log(JSON.stringify({ decision: "block", reason }));
  process.exit(0);
}

export function tail(text, lines = 60) {
  return text.trim().split("\n").slice(-lines).join("\n");
}

export function shellQuote(value) {
  return `'${value.replaceAll("'", "'\\''")}'`;
}
