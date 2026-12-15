// PostToolUse hook: after Claude edits or writes a file that matches
// checks.filePattern, run checks.lintFile on it and hand problems back to
// Claude to fix. Does nothing in projects without .flow/config.json.
import { existsSync } from "node:fs";
import path from "node:path";
import { block, loadConfig, projectRoot, readInput, run, shellQuote, tail } from "./config.mjs";

const input = readInput();
const root = projectRoot(input);
const config = loadConfig(root);
if (!config) process.exit(0);
if (config.invalid) block(config.invalid);

const lintFile = config.checks?.lintFile;
const file = input.tool_input?.file_path;
if (!lintFile || !file || !existsSync(file)) process.exit(0);

const pattern = new RegExp(config.checks?.filePattern ?? ".");
if (!pattern.test(file)) process.exit(0);

const rel = path.relative(root, path.resolve(root, file));
if (rel.startsWith("..") || path.isAbsolute(rel)) process.exit(0);

const r = run(lintFile.replaceAll("{file}", shellQuote(rel)), root);
if (r.status === 0) process.exit(0);

block(`Lint found problems in ${rel}. Fix them before moving on:\n${tail(`${r.stdout}${r.stderr}`)}`);
