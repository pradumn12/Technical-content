import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const base = "http://localhost:4180/Technical-content/";
for (const width of [360, 1280]) {
  const p = await b.newPage({
    viewport: { width, height: 870 },
    javaScriptEnabled: width === 1280,
  });
  p.on("pageerror", console.log);
  p.on("response", (r) => {
    if (r.status() > 399) console.log(r.url());
  });
  await p.goto(base);
  await p.screenshot({ path: "/tmp/home" + width + ".png" });
  const links = await p
    .locator(".entry a")
    .evaluateAll((a) => a.map((x) => x.href));
  if (width === 1280) {
    await p.fill("input", "expiry");
    await p.waitForTimeout(900);
    console.log(await p.locator(".entry:visible h2").allTextContents());
    assert.equal(await p.locator(".entry:visible").count(), 1);
  }
  for (const link of links) {
    await p.goto(link);
    await p.evaluate(() => document.querySelector("img")?.decode());
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
}
await b.close();
