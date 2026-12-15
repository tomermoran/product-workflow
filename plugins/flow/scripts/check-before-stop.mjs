// Stop hook: before Claude finishes, run checks.beforeFinish when the work
// touches matching files. "The work" is everything not yet on the base branch:
// uncommitted changes plus commits made since the branch left it. Agents
// usually commit before finishing, so looking only at uncommitted changes
// would skip the checks exactly when they matter.
//
// A pass is remembered (in the git directory) for the exact state of the
// work, so answering a question afterwards doesn't rerun the checks.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { block, git, loadConfig, projectRoot, readInput, run, tail } from "./config.mjs";

const input = readInput();
// Already continuing because of this hook: let Claude stop rather than loop.
if (input.stop_hook_active) process.exit(0);

const root = projectRoot(input);
const config = loadConfig(root);
if (!config) process.exit(0);
if (config.invalid) block(config.invalid);

const commands = config.checks?.beforeFinish ?? [];
if (commands.length === 0) process.exit(0);
if (git(["rev-parse", "--is-inside-work-tree"], root) === null) process.exit(0);

const base = config.baseBranch ?? "main";
const pattern = new RegExp(config.checks?.filePattern ?? ".");

// Where this branch left the base branch. Falls back to HEAD (uncommitted
// work only) when neither the remote nor the local base branch is known.
const mergeBase = [`origin/${base}`, base]
  .map((ref) => git(["merge-base", "HEAD", ref], root)?.trim())
  .find(Boolean);

const committed = mergeBase ? (git(["diff", "--name-only", `${mergeBase}`, "HEAD"], root) ?? "") : "";
const status = git(["status", "--porcelain", "--untracked-files=all"], root) ?? "";
const uncommitted = status
  .split("\n")
  .filter(Boolean)
  .map((line) => line.slice(3).split(" -> ").pop().replace(/^"|"$/g, ""));

const changed = [...committed.split("\n"), ...uncommitted].filter(Boolean);
if (!changed.some((file) => pattern.test(file))) process.exit(0);

// Fingerprint of the work: the commit, every change to tracked files, and the
// contents of new files git doesn't track yet (`git diff` leaves those out).
const hash = createHash("sha256");
hash.update(`${git(["rev-parse", "HEAD"], root)?.trim() ?? ""}\n`);
hash.update(git(["diff", "HEAD"], root) ?? "");
for (const file of (git(["ls-files", "--others", "--exclude-standard"], root) ?? "").split("\n").filter(Boolean)) {
  hash.update(`\0${file}\0`);
  try {
    const stats = statSync(path.join(root, file));
    hash.update(stats.size <= 5 * 1024 * 1024 ? readFileSync(path.join(root, file)) : `${stats.size}:${stats.mtimeMs}`);
  } catch {
    // Removed while we were looking; its name is enough.
  }
}
const fingerprint = hash.digest("hex");

const gitDir = git(["rev-parse", "--absolute-git-dir"], root)?.trim();
const stampFile = gitDir ? path.join(gitDir, "flow-last-check") : null;
if (stampFile && existsSync(stampFile) && readFileSync(stampFile, "utf8").trim() === fingerprint) {
  process.exit(0);
}

for (const command of commands) {
  const r = run(command, root);
  if (r.status !== 0) {
    block(`\`${command}\` failed. Fix it before finishing:\n${tail(`${r.stdout}${r.stderr}`)}`);
  }
}

if (stampFile) writeFileSync(stampFile, `${fingerprint}\n`);
