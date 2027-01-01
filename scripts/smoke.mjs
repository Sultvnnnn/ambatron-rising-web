import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://127.0.0.1:3000");
  const wait = (ms) => page.waitForTimeout(ms);
  await wait(1400);
  await page.screenshot({ path: "desktop.jpg" });
  await page.getByRole("button", { name: "Profil Si Imut" }).click();
  await wait(1000);
  await page.locator(".portraits button").nth(2).click();
  await page.getByRole("heading", { name: "Mas Faiz" }).waitFor();
  await wait(500);
  await page.screenshot({ path: ".next/profile.jpg" });
  for (const link of await page.locator("nav a").all()) {
    const box = await link.boundingBox();
    await page.mouse.move(box.x + box.width/2, box.y + box.height/2);
    await wait(400);
    assert(await link.locator("span").first().evaluate(el => el.offsetWidth > 0));
    assert.equal(await page.locator("nav [aria-current]").count(), 1);
    await page.mouse.move(0, 0);
    await wait(350);
    assert.equal(await page.locator("nav a > span").evaluateAll(
      labels => labels.filter(el => el.offsetWidth > 0).length
    ), 1);
  }
  for (const width of [320, 360, 390, 430]) {
    await page.setViewportSize({width, height: 740});
    assert(await page.locator("nav a").evaluateAll(links => links.every(link => {
      const label = link.querySelector("span");
      return label.offsetWidth > 0 && label.offsetWidth <= link.clientWidth &&
        getComputedStyle(label).opacity === "1" && link.clientHeight >= 44;
    })));
  }
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await wait(300);
    if (width === 390) await page.screenshot({ path: "mobile.jpg" });
    for (const id of ["cara-main", "gameplay", "galeri", "tim"]) {
      await page.locator('nav a[href="#' + id + '"]').click();
      await page.mouse.move(0, 0);
      await wait(1250);
      const distance = await page.locator("nav").evaluate((el, mobile) => {
        const rect = el.getBoundingClientRect();
        return mobile ? innerHeight - rect.bottom : rect.top;
      },width===390);
      assert(Math.abs(distance) < 2);
      assert.equal(
        await page.locator("nav [aria-current]").getAttribute("href"),
        "#" + id,
      );
      assert(
        await page
          .locator("nav a:not([aria-current]) > span")
          .evaluateAll((labels, mobile) => labels.every((el) => (el.offsetWidth > 0) === mobile),width===390),
      );
      assert(
        await page
          .locator("nav [aria-current] > span")
          .evaluate((el) => el.offsetWidth > 0),
      );
      assert.equal(await page.locator("dialog").count(), 0);
      console.log(
        id,
        width,
        await page.locator("nav [aria-current]").textContent({ timeout: 1500 }),
      );
      if (id === "galeri") {
        assert(await page.locator("video").evaluate((v) => v.paused));
        const selected = page.locator(".film [aria-hidden=false]");
        const center = await selected.evaluate(
          (el) => el.getBoundingClientRect().x - el.parentElement.getBoundingClientRect().x,
        );
        for (const direction of [
          "berikutnya",
          "sebelumnya",
          "sebelumnya",
          "berikutnya",
        ]) {
          await page.getByLabel("Gambar " + direction).click();
          await wait(100);
          const during = await selected.evaluate(
            (el) => el.getBoundingClientRect().x - el.parentElement.getBoundingClientRect().x,
          );
          assert(
            direction === "berikutnya"
              ? during > center + 2
              : during < center - 2,
          );
          await wait(750);
          assert(
            Math.abs(
              (await selected.evaluate((el) => el.getBoundingClientRect().x - el.parentElement.getBoundingClientRect().x)) -
                center,
            ) < 2,
          );
        }
      }
      if (id === "cara-main") {

        for (const index of [0, 1, 2]) {
          const button = page.locator(".guide li button").nth(index);
          await button.click();
          await wait(350);
          assert.equal(await button.getAttribute("aria-pressed"), "true");
          assert.equal(await page.locator(".board b").count(), index + 2);
          assert.equal(await page.locator(".board [data-selected=true] b").count(), 1);
        }
        await page.getByRole("button",{name:"Ulangi",exact:true}).click();
        assert.equal(await page.locator(".board b").count(),2);
        await wait(400);
      }
      if (id === "gameplay") {
        await page.locator("video").evaluate((v) => v.play());
        await wait(500);
        assert(
          await page.locator("video").evaluate((v) => v.currentTime > 0.2),
        );
      }
      await page.screenshot({ path: ".next/" + id + width + ".jpg" });
    }
  }
  await page.locator("footer a").click();
  await wait(1500);
  await page.reload();
  await page.waitForTimeout(1000);
  assert.deepEqual(errors, []);
  await page.locator(".launch a").click();
  await wait(6500);
  await page.screenshot({ path: "play.jpg" });
} finally {
  await browser.close();
}




