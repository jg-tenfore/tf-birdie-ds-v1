#!/usr/bin/env node
/**
 * Screenshots for the docs pages: .storybook/static/docs/screens/<story-id>.webp.
 *
 * Every Birdie V1 screen is a Storybook story, so this drives the running Storybook's story iframe
 * in headless Chromium at the story's device size and converts the shot with cwebp. Docs pages
 * show it with the docs-kit's `screen("<story-id>")` inside a flat CSS frame (docs-kit/frames.tsx).
 * Same output layout as tf-birdie-ds-v2's script.
 *
 *   npx storybook dev -p 6025 --no-open
 *   node scripts/capture-screens.mjs <story-id> [<story-id> …]   # just these
 *   node scripts/capture-screens.mjs --prefix prototypes-tablet  # every story whose id starts so
 *   node scripts/capture-screens.mjs --missing --prefix reviews  # only those not captured yet
 *
 * Device: stories under Prototypes › Mobile (and any story whose meta sets the `mobile` viewport)
 * are the 402×797 handheld canvas, captured at 2× so they stay sharp; everything else is the
 * 1280×800 landscape tablet. Output: cwebp -q 80; tablets 1280 wide, phones keep their 2× width.
 *
 * Env: STORYBOOK_URL (default http://localhost:6025), CWEBP.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { chromium } from "playwright";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, ".storybook/static/docs/screens");
const SB = (process.env.STORYBOOK_URL ?? "http://localhost:6025").replace(/\/$/, "");
const CWEBP = process.env.CWEBP ?? (fs.existsSync("/opt/homebrew/bin/cwebp") ? "/opt/homebrew/bin/cwebp" : "cwebp");

const args = process.argv.slice(2);
const flag = (name) => {
    const i = args.indexOf(name);
    return i === -1 ? null : args.splice(i, 2)[1];
};
const prefix = flag("--prefix");
const missingOnly = args.includes("--missing");
const ids = args.filter((a) => !a.startsWith("--"));

const index = await (await fetch(`${SB}/index.json`)).json();
const stories = Object.values(index.entries).filter((e) => e.type === "story");
const wanted = stories.filter(
    (e) => ids.includes(e.id) || (prefix && e.id.startsWith(prefix)),
);
for (const id of ids) if (!stories.some((e) => e.id === id)) console.warn(`unknown story id: ${id}`);

const isMobile = (e) => e.title.startsWith("Prototypes/Mobile");
const TABLET = { width: 1280, height: 800, scale: 1 };
const PHONE = { width: 402, height: 797, scale: 2 };

fs.mkdirSync(OUT, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "birdie-shots-"));
const browser = await chromium.launch();
let done = 0;
for (const e of wanted) {
    const file = path.join(OUT, `${e.id}.webp`);
    if (missingOnly && fs.existsSync(file)) continue;
    const d = isMobile(e) ? PHONE : TABLET;
    const page = await browser.newPage({ viewport: { width: d.width, height: d.height }, deviceScaleFactor: d.scale });
    try {
        await page.goto(`${SB}/iframe.html?id=${e.id}&viewMode=story`, { waitUntil: "networkidle", timeout: 60_000 });
        await page.waitForSelector("#storybook-root > *", { timeout: 30_000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(600);
        const png = path.join(tmp, `${e.id}.png`);
        await page.screenshot({ path: png });
        const resize = d.scale === 1 ? ["-resize", "1280", "0"] : [];
        execFileSync(CWEBP, ["-quiet", "-q", "80", ...resize, png, "-o", file]);
        done++;
        console.log(`✓ ${e.id}`);
    } catch (err) {
        console.warn(`✗ ${e.id}: ${err.message.split("\n")[0]}`);
    } finally {
        await page.close();
    }
}
await browser.close();
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${done} screens → ${path.relative(ROOT, OUT)}`);
