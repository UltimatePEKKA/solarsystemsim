import { chromium } from "playwright";
import { pathToFileURL } from "node:url";

const html = pathToFileURL("/workspace/.grok/og-art.html").href;

const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

async function shot(hash, w, h, out) {
  const page = await browser.newPage({
    viewport: { width: w, height: h },
    deviceScaleFactor: 2,
  });
  await page.goto(html + hash, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.documentElement.dataset.ready === "1");
  await page.waitForTimeout(200);
  await page.screenshot({ path: out, type: "png", omitBackground: false });
  await page.close();
}

await shot("#og", 1200, 630, "/workspace/.grok/og-raw.png");
await shot("#banner", 1200, 264, "/workspace/.grok/banner-raw.png");
await browser.close();
console.log("rendered");
