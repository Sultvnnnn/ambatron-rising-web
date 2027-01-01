import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [390, 1440, 320, 1024]) {
    const p = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 900 },
      isMobile: width < 800,
      hasTouch: width < 800,
    });
    p.on("pageerror", (e) => console.log(e.message));
    await p.goto("http://127.0.0.1:3000/");
    await p.waitForTimeout(900);
    for (const id of ["cara-main", "gameplay", "galeri"]) {
      await p
        .locator("#" + id)
        .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
      await p.waitForTimeout(800);
      await p.screenshot({ path: ".next/" + id + width + ".jpg" });
      console.log(width, id);
      if (id === "gameplay") {
        await p.locator(".cover").click();
        await p.locator(".chapters-list button").last().click();
        await p.waitForTimeout(450);
        assert(
          await p
            .locator("video")
            .evaluate((v) => v.currentTime >= 20 && !v.paused),
        );
      }
      if (id === "galeri") {
        await p.locator(".thumbnails button").nth(1).click();
        await p.waitForTimeout(700);
        assert.equal(
          await p.locator(".art-title h3").textContent(),
          "Pasukan Merapi",
        );
        await p.getByLabel("Gambar berikutnya").click();
        await p.waitForTimeout(700);
        assert.equal(
          await p.locator(".art-title h3").textContent(),
          "Pos Merapi",
        );
      }
    }
    await p.close();
  }
} finally {
  await browser.close();
}

