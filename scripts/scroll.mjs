import { chromium } from "playwright";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3178"],
  { windowsHide: true },
);
const url = "http://127.0.0.1:3178";
try {
  await new Promise((resolve, reject) => {
    server.stdout.on("data", (data) => {
      if (data.toString().includes("Ready")) resolve();
    });
    server.once("exit", () =>
      reject(new Error("Preview server failed to start")),
    );
  });
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [1440, 390]) {
      const page = await browser.newPage({
        viewport: { width, height: width === 390 ? 844 : 900 },
        isMobile: width === 390,
        hasTouch: width === 390,
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(url);
      await page.locator("nav[data-ready=true]").waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(900);
      const hero = page.locator(".world .embers i");
      const footer = page.locator(".footer-mark .embers i");
      assert.equal(await hero.count(), 24);
      assert.equal(await footer.count(), 0);
      const scroll = async (end) =>
        page.evaluate(async (end) => {
          const positions = [],
            heights = new Set();
          const target = end
            ? document.documentElement.scrollHeight - innerHeight
            : 0;
          window.scrollTo({ top: target, behavior: "smooth" });
          const start = performance.now();
          while (performance.now() - start < 3000) {
            await new Promise(requestAnimationFrame);
            positions.push(scrollY);
            heights.add(document.documentElement.scrollHeight);
            if (Math.abs(scrollY - target) < 2) break;
          }
          return {
            samples: positions.length,
            reversals: positions.filter(
              (y, i) => i && (y - positions[i - 1]) * (end ? 1 : -1) < -1,
            ).length,
            heights: [...heights],
            remaining: Math.abs(scrollY - target),
          };
        }, end);
      for (const end of [true, false]) {
        const stats = await scroll(end);
        console.log(width, end ? "down" : "up", stats);
        assert.equal(stats.reversals, 0);
        assert.equal(stats.heights.length, 1);
        assert(stats.remaining < 2);
        await page.waitForTimeout(350);
        assert.equal(await hero.count(), end ? 0 : 24);
        assert.equal(await footer.count(), end ? 24 : 0);
      }
      for (const [progress, count] of [
        [0, 2],
        [0.22, 3],
        [0.4, 4],
      ]) {
        await page.locator("#cara-main").evaluate((el, v) => {
          const r = el.getBoundingClientRect();
          scrollTo({
            top: scrollY + r.top + r.height * v,
            behavior: "instant",
          });
        }, progress);
        await page.waitForTimeout(350);
        assert.equal(await page.locator(".board b").count(), count);
      }
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await browser.close();
  }
} finally {
  server.kill();
}
