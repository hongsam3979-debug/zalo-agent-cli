// Build the static Daechang Vietnam site (sites/daechang) into dist/daechang-site.
// The site is a single self-contained HTML file, so "building" means:
//   1. check every inline <script> parses, so a broken edit fails the build;
//   2. copy the page to the output folder, ready for any static host.
import { readFileSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "sites", "daechang", "index.html");
const outDir = join(root, "dist", "daechang-site");

const html = readFileSync(src, "utf8");
if (!/^<!DOCTYPE html>/i.test(html)) throw new Error("index.html must start with <!DOCTYPE html>");

const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
if (scripts.length === 0) throw new Error("no inline <script> found");
scripts.forEach((code, i) => {
    try {
        new vm.Script(code, { filename: `inline-script-${i + 1}.js` });
    } catch (err) {
        console.error(`Inline script ${i + 1} has a syntax error: ${err.message}`);
        process.exit(1);
    }
});

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "index.html"));
console.log(`Daechang site OK: ${scripts.length} inline script(s) parsed, ${(html.length / 1024).toFixed(0)} KB -> ${outDir}`);
