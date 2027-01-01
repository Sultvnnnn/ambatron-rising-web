import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [390, 1440, 320, 1024]) {
    const p = await browser.newPage({
      viewport: { width, height: width < 800 ? 844 : 900 },
      isMobile: width < 800,
      hasTouch: width < 800,
    });
    p.on("pageerror", (e) => console.error(e.message));
    await p.goto("http://127.0.0.1:3000/#tim");
    await p.waitForTimeout(1750);
    await p.screenshot({ path: ".next/team" + width + ".jpg" });
    await p.evaluate(() =>
      scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
    );
    await p.waitForTimeout(350);
    await p.screenshot({ path: ".next/footer" + width + ".jpg" });
    const mark = await p.locator(".footer-mark").boundingBox();
    const svg = await p.locator(".footer-mark svg").boundingBox();
    console.log(width, mark.height, svg.height);
    assert(mark.height < svg.height);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.locator("footer a").click();
    await p.waitForTimeout(1350);
    assert(await p.evaluate(() => scrollY === 0));
    await p.close();
  }
} finally {
  await browser.close();
}
