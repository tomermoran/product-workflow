// Tests for the flow hooks, run against throwaway git repositories.
// Run with: node --test tests/
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const scripts = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "plugins", "flow", "scripts");

function git(dir, ...args) {
  execFileSync("git", args, { cwd: dir, stdio: "ignore" });
}

// A repo with one commit on main, a feature branch checked out, and a flow
// config whose checks append to a log file so tests can see what ran.
function makeRepo({ beforeFinish = ["echo ran >> checks.log"], lintFile } = {}) {
  const dir = mkdtempSync(path.join(tmpdir(), "flow-hooks-"));
  git(dir, "init", "-q", "-b", "main");
  git(dir, "config", "user.email", "test@example.com");
  git(dir, "config", "user.name", "Test");
  mkdirSync(path.join(dir, ".flow"));
  const checks = { filePattern: "\\.ts$", beforeFinish };
  if (lintFile) checks.lintFile = lintFile;
  writeFileSync(path.join(dir, ".flow", "config.json"), JSON.stringify({ baseBranch: "main", checks }));
  writeFileSync(path.join(dir, ".gitignore"), "checks.log\n");
  writeFileSync(path.join(dir, "README.md"), "hello\n");
  git(dir, "add", ".");
  git(dir, "commit", "-q", "-m", "init");
  git(dir, "checkout", "-q", "-b", "feature");
  return dir;
}

function runHook(script, dir, input = {}) {
  const r = spawnSync("node", [path.join(scripts, script)], {
    cwd: dir,
    input: JSON.stringify({ cwd: dir, ...input }),
    encoding: "utf8",
    env: { ...process.env, CLAUDE_PROJECT_DIR: dir },
  });
  assert.equal(r.status, 0, r.stderr);
  return r.stdout.trim() ? JSON.parse(r.stdout) : null;
}

const ranCount = (dir) =>
  existsSync(path.join(dir, "checks.log")) ? readFileSync(path.join(dir, "checks.log"), "utf8").split("\n").filter(Boolean).length : 0;

test("before-finish skips when nothing matching changed", () => {
  const dir = makeRepo();
  writeFileSync(path.join(dir, "notes.md"), "only docs\n");
  assert.equal(runHook("check-before-stop.mjs", dir), null);
  assert.equal(ranCount(dir), 0);
});

test("before-finish runs for uncommitted matching changes", () => {
  const dir = makeRepo();
  writeFileSync(path.join(dir, "a.ts"), "export const a = 1;\n");
  assert.equal(runHook("check-before-stop.mjs", dir), null);
  assert.equal(ranCount(dir), 1);
});

test("before-finish runs for committed changes on the branch", () => {
  const dir = makeRepo();
  writeFileSync(path.join(dir, "a.ts"), "export const a = 1;\n");
  git(dir, "add", "a.ts");
  git(dir, "commit", "-q", "-m", "add a");
  assert.equal(runHook("check-before-stop.mjs", dir), null);
  assert.equal(ranCount(dir), 1);
});

test("before-finish doesn't rerun for the same state after a pass", () => {
  const dir = makeRepo();
  writeFileSync(path.join(dir, "a.ts"), "export const a = 1;\n");
  runHook("check-before-stop.mjs", dir);
  runHook("check-before-stop.mjs", dir);
  assert.equal(ranCount(dir), 1);
  writeFileSync(path.join(dir, "a.ts"), "export const a = 2;\n");
  runHook("check-before-stop.mjs", dir);
  assert.equal(ranCount(dir), 2);
});

test("before-finish blocks with the failing command's output", () => {
  const dir = makeRepo({ beforeFinish: ["echo type error in a.ts && exit 1"] });
  writeFileSync(path.join(dir, "a.ts"), "export const a = 1;\n");
  const out = runHook("check-before-stop.mjs", dir);
  assert.equal(out.decision, "block");
  assert.match(out.reason, /type error in a\.ts/);
});

test("before-finish lets Claude stop when already continuing from this hook", () => {
  const dir = makeRepo({ beforeFinish: ["exit 1"] });
  writeFileSync(path.join(dir, "a.ts"), "export const a = 1;\n");
  assert.equal(runHook("check-before-stop.mjs", dir, { stop_hook_active: true }), null);
});

test("hooks do nothing without .flow/config.json", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "flow-hooks-none-"));
  git(dir, "init", "-q");
  writeFileSync(path.join(dir, "a.ts"), "x\n");
  assert.equal(runHook("check-before-stop.mjs", dir), null);
  assert.equal(runHook("lint-file.mjs", dir, { tool_input: { file_path: path.join(dir, "a.ts") } }), null);
});

test("lint-file blocks on a failing lint and passes the file path", () => {
  const dir = makeRepo({ lintFile: "echo problem in {file} && exit 1" });
  const file = path.join(dir, "a.ts");
  writeFileSync(file, "x\n");
  const out = runHook("lint-file.mjs", dir, { tool_input: { file_path: file } });
  assert.equal(out.decision, "block");
  assert.match(out.reason, /problem in a\.ts/);
});

test("lint-file ignores files outside the pattern", () => {
  const dir = makeRepo({ lintFile: "exit 1" });
  const file = path.join(dir, "notes.md");
  writeFileSync(file, "x\n");
  assert.equal(runHook("lint-file.mjs", dir, { tool_input: { file_path: file } }), null);
});
