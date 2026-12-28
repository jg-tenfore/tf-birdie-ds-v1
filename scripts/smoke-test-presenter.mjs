import { chromium } from "playwright";

/**
 * Smoke test for the **device stage** every prototype page opens on.
 *
 * The other two suites open the app alone (`?embed=1`) and never see the stage,
 * so this one covers it: the frame is the size of the device, the app inside it
 * really lays out at that size, the presenter's panel changes the device
 * without reloading the app, the address bar keeps naming the screen, and a
 * device of the other kind opens the other page.
 */

const BASE = process.env.SMOKE_URL ?? "http://localhost:8098/tf-birdie-ds-v1/prototype/";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

const step = async (label, fn) => {
    try {
        await fn();
        console.log(`  PASS  ${label}`);
    } catch (e) {
        console.log(`  FAIL  ${label} — ${e.message.split("\n")[0]}`);
        process.exitCode = 1;
    }
};

const expect = (ok, message) => {
    if (!ok) throw new Error(message);
};

const presenter = page.locator("[data-device-presenter]");
const app = page.frameLocator("iframe");
const appWindow = () => app.locator("body").evaluate(() => ({ w: window.innerWidth, h: window.innerHeight, hash: window.location.hash }));
const pick = async (id) => {
    if (!(await presenter.locator("select").count())) await presenter.getByRole("button").first().click();
    await presenter.locator("select").selectOption(id);
};

console.log("device stage");
await page.goto(`${BASE}#/proshop`, { waitUntil: "networkidle" });

await step("the terminal opens on the Clover Mini, in a frame its own size", async () => {
    const text = (await presenter.innerText()).replace(/\s+/g, " ");
    expect(/Clover Mini 1280×800 · 16:10/.test(text), `pill says "${text}"`);
    const w = await appWindow();
    expect(w.w === 1280 && w.h === 800, `the app's viewport is ${w.w}×${w.h}`);
    expect(new URL(page.url()).searchParams.get("device") === "clover-mini", `address is ${page.url()}`);
});

await step("the address bar follows the app", async () => {
    await app.locator('input[aria-label="Enter your PIN"]').fill("1234");
    await app.getByRole("button", { name: /sign in/i }).click();
    await app.locator("text=Pro Shop Order").first().waitFor({ timeout: 8000 });
    await page.waitForFunction(() => window.location.hash === "#/proshop", null, { timeout: 4000 });
});

await step("a new device resizes the app without reloading it", async () => {
    await pick("large-display");
    await page.waitForFunction(() => document.querySelector("iframe").offsetWidth === 1920, null, { timeout: 4000 });
    const w = await appWindow();
    expect(w.w === 1920 && w.h === 1080, `the app's viewport is ${w.w}×${w.h}`);
    expect((await app.locator("text=Pro Shop Order").count()) > 0, "the operator was signed out");
    const shown = await page.evaluate(() => document.querySelector("iframe").getBoundingClientRect().width);
    expect(shown < 1440, `a 1920 device is drawn ${shown}px wide in a 1440 window`);
});

await step("a hash in the address bar moves the app", async () => {
    await page.evaluate(() => {
        window.location.hash = "#/teesheet";
    });
    await page.waitForFunction(() => document.querySelector("iframe").contentWindow.location.hash === "#/teesheet", null, {
        timeout: 4000,
    });
});

await step("a handheld opens the phone prototype, on that handheld", async () => {
    await pick("clover-flex");
    await page.waitForURL(/mobile\.html/, { timeout: 8000 });
    await page.waitForLoadState("networkidle");
    expect(new URL(page.url()).searchParams.get("device") === "clover-flex", `address is ${page.url()}`);
    const size = await app.locator("body").evaluate(() => ({
        w: window.innerWidth,
        h: window.innerHeight,
        sw: document.documentElement.scrollWidth,
        sh: document.documentElement.scrollHeight,
    }));
    expect(size.w === 360 && size.h === 720, `the app's viewport is ${size.w}×${size.h}`);
    expect(size.sw === 360 && size.sh === 720, `the phone overflows its frame: ${size.sw}×${size.sh}`);
});

await step("?presenter=0 hides the panel and keeps the frame", async () => {
    await page.goto(`${BASE}?presenter=0#/signin`, { waitUntil: "networkidle" });
    expect((await presenter.count()) === 0, "the panel is still there");
    expect((await page.locator("iframe").count()) === 1, "the frame is gone");
});

await step("no runtime errors", async () => {
    expect(errors.length === 0, [...new Set(errors)].join(" | "));
});

await browser.close();
