#!/usr/bin/env node
// Export a feature's screens from Storybook as PNG images, one per story,
// viewport and theme, in folders that mirror a Figma file's pages:
//   <out>/<viewport>-<theme>/<story name>.png
//
// Usage:
//   node export-screens.mjs --storybook http://localhost:6006 \
//     --title "Screens/Import and analyze" --out design-exports/import-and-analyze \
//     [--viewports mobile,desktop] [--themes light,dark] [--theme-global theme]
//
// Uses the project's own Playwright (it must be a dependency of the project).
// Themes are switched through a Storybook global (default name "theme"); with
// one theme, no global is set.
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  options: {
    storybook: { type: "string" },
    title: { type: "string" },
    out: { type: "string" },
    viewports: { type: "string", default: "mobile,desktop" },
    themes: { type: "string", default: "light" },
    "theme-global": { type: "string", default: "theme" },
  },
});

if (!values.storybook || !values.title || !values.out) {
  console.error("Usage: export-screens.mjs --storybook <url> --title <Screens/Feature> --out <folder>");
  process.exit(2);
}

const sizes = {
  mobile: { width: 390, height: 844 },
  tablet: { width: 820, height: 1180 },
  desktop: { width: 1440, height: 900 },
};

const require = createRequire(path.join(process.cwd(), "package.json"));
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error("Playwright isn't installed in this project. Install it, or export the screens another way.");
  process.exit(1);
}

const base = values.storybook.replace(/\/$/, "");
const index = await fetch(`${base}/index.json`).then((r) => {
  if (!r.ok) throw new Error(`Couldn't read ${base}/index.json (HTTP ${r.status}). Is Storybook running?`);
  return r.json();
});

const stories = Object.values(index.entries ?? index.stories ?? {}).filter(
  (entry) => entry.type !== "docs" && (entry.title === values.title || entry.title?.startsWith(`${values.title}/`)),
);
if (stories.length === 0) {
  console.error(`No stories found under "${values.title}".`);
  process.exit(1);
}

const viewports = values.viewports.split(",").map((v) => v.trim()).filter(Boolean);
const themes = values.themes.split(",").map((t) => t.trim()).filter(Boolean);
const safe = (name) => name.replace(/[^\p{L}\p{N} ._-]+/gu, " ").trim();

const browser = await chromium.launch();
let count = 0;
try {
  for (const viewport of viewports) {
    const size = sizes[viewport];
    if (!size) throw new Error(`Unknown viewport "${viewport}". Use ${Object.keys(sizes).join(", ")}.`);
    for (const theme of themes) {
      const folder = path.join(values.out, `${viewport}-${theme}`);
      mkdirSync(folder, { recursive: true });
      const page = await browser.newPage({ viewport: size, colorScheme: theme === "dark" ? "dark" : "light" });
      for (const story of stories) {
        const globals = themes.length > 1 ? `&globals=${encodeURIComponent(`${values["theme-global"]}:${theme}`)}` : "";
        await page.goto(`${base}/iframe.html?id=${story.id}&viewMode=story${globals}`, { waitUntil: "networkidle" });
        const group = story.title.slice(values.title.length).replace(/^\//, "");
        const name = safe([group, story.name].filter(Boolean).join(" - "));
        await page.screenshot({ path: path.join(folder, `${name}.png`), fullPage: true });
        count += 1;
      }
      await page.close();
    }
  }
} finally {
  await browser.close();
}

console.log(`Exported ${count} images to ${values.out}`);
