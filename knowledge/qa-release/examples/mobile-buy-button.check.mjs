// Playwright check: on an iPhone-sized screen the Add to bag button is visible without
// scrolling and is at least 44x44 px. Uses user-facing locators (getByRole) as the
// Playwright best-practices page recommends. Self-contained: it loads a tiny local page.
// Run: node knowledge/qa-release/examples/mobile-buy-button.check.mjs
// In a project with @playwright/test installed, use: import { chromium, devices } from "playwright";
import { createRequire } from "node:module";
const { chromium, devices } = createRequire(import.meta.url)("playwright");

const html = (buttonTop) => `<!doctype html><meta name="viewport" content="width=device-width">
<body style="margin:0;font-family:sans-serif">
<img alt="Bag" style="display:block;width:100%;height:${buttonTop}px;background:#D6C2A1">
<h1 style="font-size:20px;margin:8px">Example bag</h1>
<button style="width:100%;height:48px;background:#3E5139;color:#fff">Add to bag</button></body>`;

async function check(page, label) {
  const btn = page.getByRole("button", { name: "Add to bag" });
  const box = await btn.boundingBox();
  const vh = page.viewportSize().height;
  const inView = box.y + box.height <= vh;
  const bigEnough = box.width >= 44 && box.height >= 44;
  console.log(`${label}: in first screen=${inView} size=${Math.round(box.width)}x${box.height} -> ${inView && bigEnough ? "PASS" : "FAIL"}`);
  return inView && bigEnough;
}

const browser = await chromium.launch();
const context = await browser.newContext({ ...devices["iPhone 13"] });
const page = await context.newPage();
await page.setContent(html(500));
const good = await check(page, "image 500px tall");
await page.setContent(html(900));
const bad = await check(page, "image 900px tall");
await browser.close();
if (!good || bad) { console.error("unexpected result"); process.exit(1); }
