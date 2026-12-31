/** Production paper unveiling: layout, lifecycle and real file-entry regression. */
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { launch } from "puppeteer-core";
import sharp from "sharp";
import { createEvidenceDirectory } from "./helpers/evidence-directory.ts";

const output = createEvidenceDirectory("cloakpdf-air-artwork");
const url = process.env.E2E_URL ?? "http://127.0.0.1:8155";
const browser = await launch({
  executablePath:
    process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: process.env.E2E_HEADED !== "1",
});
const layouts: unknown[] = [];
const lifecycle: string[] = [];
const errors: string[] = [];
const materials: Record<string, { paper: number; blue: number }> = {};
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page.goto(url, { waitUntil: "networkidle0" });
  for (const [width, height] of [
    [320, 568],
    [375, 812],
    [390, 844],
    [430, 932],
    [639, 800],
    [640, 800],
    [641, 800],
    [768, 1024],
    [959, 768],
    [960, 768],
    [961, 768],
    [1024, 768],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
    [844, 390],
  ]) {
    await page.setViewport({ width, height, hasTouch: width <= 1024 });
    for (const theme of ["light", "dark"]) {
      await page.emulateMediaFeatures([
        { name: "prefers-color-scheme", value: theme },
        { name: "prefers-reduced-motion", value: "reduce" },
      ]);
      for (const text of [16, 32]) {
        const state = await page.evaluate(async (size) => {
          document.documentElement.style.fontSize = `${size}px`;
          await document.fonts.ready;
          await new Promise(requestAnimationFrame);
          const root = document.querySelector<HTMLElement>(".pdf-page-stack")!;
          const poster = root.querySelector<HTMLImageElement>("picture img")!;
          await poster.decode();
          const box = poster.getBoundingClientRect();
          const browse = document.querySelector(".pdf-file-browse")!.getBoundingClientRect();
          return {
            overflow: document.documentElement.scrollWidth > innerWidth + 1,
            contained: box.width > 0 && box.left >= 0 && box.right <= innerWidth + 1,
            source: new URL(poster.currentSrc).pathname,
            dimensions: [poster.naturalWidth, poster.naturalHeight],
            state: root.dataset.artState,
            alt: poster.getAttribute("alt"),
            motionSheet: Boolean(root.querySelector(".air-composer-frames")),
            replayHidden: root.querySelector<HTMLButtonElement>(".air-artwork-replay")!.hidden,
            animations: root.getAnimations({ subtree: true }).length,
            input: Boolean(document.querySelector("input[type=file]:not(:disabled)")),
            browseVisible: browse.top >= 0 && browse.bottom <= innerHeight,
            finishedChapters: [".pdf-sign-seal", ".pdf-cited-answer"].every(
              (s) => getComputedStyle(document.querySelector(s)!).opacity === "1",
            ),
            bound: getComputedStyle(document.querySelector("[data-merge-cover]")!).opacity,
          };
        }, text);
        assert.equal(state.overflow, false, JSON.stringify({ width, height, theme, text, state }));
        assert.equal(state.contained, true);
        assert.equal(state.source, `/composer/cloakpdf-opening-${theme}.webp`);
        assert.deepEqual(state.dimensions, [1200, 900]);
        assert.equal(state.state, "reduced");
        assert.equal(state.alt, "");
        assert.equal(state.motionSheet, false);
        assert.equal(state.replayHidden, true);
        assert.equal(state.animations, 0);
        assert.equal(state.input, true);
        if (text === 16) assert.ok(state.browseVisible, `Browse files at ${width}×${height}`);
        assert.equal(state.bound, "1");
        assert.ok(state.finishedChapters);
        if (width === 1440 && text === 16) {
          const artwork = await page.$(".pdf-page-stack picture img");
          assert.ok(artwork);
          const { data, info } = await sharp(await artwork.screenshot())
            .removeAlpha()
            .raw()
            .toBuffer({ resolveWithObject: true });
          let blue = 0;
          let paper = 0;
          for (let i = 0; i < data.length; i += info.channels) {
            const [r, g, b] = data.subarray(i, i + 3);
            if (b > r + 24 && g > r + 10) blue++;
            if (r > 190 && g > 185 && r > b + 7) paper++;
          }
          materials[theme] = { paper, blue };
          assert.ok(
            Math.min(paper, blue) > info.width * info.height * 0.01,
            `Both the printed sheet and blue sleeve must remain visible in ${theme}`,
          );
        }
        layouts.push({ width, height, theme, text, ...state });
        if (text === 16 && [320, 390, 1280, 1440].includes(width))
          await page.screenshot({
            path: resolve(output, `home-${width}-${theme}.png`),
            fullPage: true,
          });
      }
    }
  }
  await page.click(".pdf-answer-example button");
  assert.equal(
    await page.$eval(".pdf-answer-example [aria-live]", (e) => e.textContent),
    "Where? North inlet · p. 1",
  );
  assert.equal(
    await page.$eval('[data-answer="location"]', (e) => getComputedStyle(e).display),
    "inline",
  );
  await page.close();
  for (const mode of ["normal", "unsupported", "constrained", "save-data", "forced"] as const) {
    const ctx = await browser.createBrowserContext();
    const p = await ctx.newPage();
    p.on("pageerror", (e) => errors.push(String(e)));
    await p.setViewport({ width: 1440, height: 1000 });
    await p.evaluateOnNewDocument(() => {
      // Isolate artwork geometry from the asynchronous first-cache notice.
      // Real worker/update behavior is covered by the dedicated PWA suites.
      Object.defineProperty(navigator, "serviceWorker", { value: undefined });
      Object.defineProperty(navigator, "hardwareConcurrency", { value: 8, configurable: true });
      Object.defineProperty(navigator, "deviceMemory", { value: 8, configurable: true });
    });
    if (mode === "unsupported")
      await p.evaluateOnNewDocument(() => {
        Element.prototype.animate = undefined as unknown as typeof Element.prototype.animate;
      });
    if (mode === "constrained")
      await p.evaluateOnNewDocument(() => {
        Object.defineProperty(navigator, "deviceMemory", { value: 4 });
      });
    if (mode === "save-data")
      await p.evaluateOnNewDocument(() => {
        Object.defineProperty(navigator, "connection", { value: { saveData: true } });
      });
    if (mode === "forced") {
      const cdp = await p.createCDPSession();
      await cdp.send("Emulation.setEmulatedMedia", {
        features: [{ name: "forced-colors", value: "active" }],
      });
    }
    await p.goto(url, { waitUntil: "domcontentloaded" });
    await p.waitForSelector(".pdf-page-stack");
    if (mode === "normal") {
      await p.waitForFunction(
        () =>
          document.querySelector<HTMLElement>(".pdf-page-stack")!.dataset.artState === "playing",
      );
      const geometry = () =>
        p.evaluate(() =>
          [".pdf-page-stack picture img", "#workbench"].map((s) => {
            const b = document.querySelector(s)!.getBoundingClientRect();
            return { x: b.x, y: b.y, width: b.width, height: b.height };
          }),
        );
      await p.waitForSelector('.pdf-page-stack .air-composer-frames[aria-hidden="true"] img');
      const before = await geometry();
      await p.screenshot({ path: resolve(output, "unveiling.png") });
      await p.evaluate(() => scrollTo(0, document.body.scrollHeight));
      await p.waitForFunction(
        () =>
          document.querySelector<HTMLElement>(".pdf-page-stack")!.dataset.artState === "offscreen",
      );
      assert.equal(
        await p.$eval(".pdf-page-stack", (e) =>
          e.getAnimations({ subtree: true }).every((a) => a.playState === "paused"),
        ),
        true,
      );
      await p.evaluate(() => scrollTo(0, 0));
      await p.evaluate(() =>
        dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true })),
      );
      await p.waitForFunction(
        () => document.querySelector<HTMLElement>(".pdf-page-stack")!.dataset.artState === "hidden",
      );
      await p.evaluate(() =>
        dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })),
      );
      await p.waitForFunction(
        () =>
          document.querySelector<HTMLElement>(".pdf-page-stack")!.dataset.artState === "complete",
      );
      assert.deepEqual(await geometry(), before, "Poster and real entry must remain anchored");
      assert.equal(await p.$(".air-composer-frames"), null);
      const mergePose = (fraction: number) =>
        p.$eval(
          ".pdf-merge-study",
          async (art, viewportFraction) => {
            scrollTo({
              top: scrollY + art.getBoundingClientRect().top - innerHeight * viewportFraction,
              behavior: "instant",
            });
            await new Promise(requestAnimationFrame);
            await new Promise(requestAnimationFrame);
            return {
              cover: Number(getComputedStyle(art.querySelector("[data-merge-cover]")!).opacity),
              binding: Number(getComputedStyle(art.querySelector("[data-merge-binding]")!).opacity),
              spread:
                art.querySelector('[data-merge-leaf="2"]')!.getBoundingClientRect().right -
                art.querySelector('[data-merge-leaf="1"]')!.getBoundingClientRect().left,
            };
          },
          fraction,
        );
      if (
        await p.evaluate(() =>
          CSS.supports("(animation-timeline: view()) and (animation-range: entry)"),
        )
      ) {
        const loose = await mergePose(0.95);
        const mid = await mergePose(0.68);
        const bound = await mergePose(0.34);
        assert.equal(loose.cover, 0);
        assert.ok(mid.cover > loose.cover && mid.cover < bound.cover);
        assert.equal(bound.cover, 1);
        assert.ok(bound.spread < mid.spread && mid.spread < loose.spread);
        assert.equal(loose.binding, 0, "Loose sheets have no shared spine");
        assert.ok(mid.binding < mid.cover, "The two leaves align before the stitching engages");
        assert.equal(bound.binding, 1, "The completed document is bound");
        assert.deepEqual(await mergePose(0.68), mid, "Reversing scroll restores the same pose");
        assert.deepEqual(await mergePose(0.95), loose);

        for (const [scene, ink, finish] of [
          [".pdf-sign-study", ".pdf-sign-ink", ".pdf-sign-seal"],
          [".pdf-answer-study", ".pdf-source-rule", ".pdf-cited-answer"],
        ]) {
          const pose = (fraction: number) =>
            p.$eval(
              scene,
              async (art, fraction, ink, finish) => {
                scrollTo({
                  top: scrollY + art.getBoundingClientRect().top - innerHeight * fraction,
                  behavior: "instant",
                });
                await new Promise(requestAnimationFrame);
                await new Promise(requestAnimationFrame);
                return {
                  ink: getComputedStyle(art.querySelector(ink)!).clipPath,
                  finish: Number(getComputedStyle(art.querySelector(finish)!).opacity),
                };
              },
              fraction,
              ink,
              finish,
            );
          const start = await pose(0.97);
          const writing = await pose(0.74);
          const confirming = await pose(0.6);
          const settled = await pose(0.34);
          assert.notEqual(start.ink, writing.ink, scene + " reveals ink first");
          assert.equal(writing.finish, 0);
          assert.ok(confirming.finish > 0 && confirming.finish < 1);
          assert.equal(settled.finish, 1);
          assert.deepEqual(await pose(0.6), confirming, scene + " reverses at the same offset");
          assert.deepEqual(await pose(0.97), start);
        }

        // A tall screen can reach the footer before the chapter reaches the reading line.
        const filedAt = (visible: number) =>
          p.$eval(
            ".pdf-filed-document",
            async (art, visible) => {
              const box = art.getBoundingClientRect();
              scrollTo({
                top: scrollY + box.top - innerHeight + box.height * visible,
                behavior: "instant",
              });
              await new Promise(requestAnimationFrame);
              await new Promise(requestAnimationFrame);
              const leaf = art.querySelector(".pdf-filed-leaf")!;
              return new DOMMatrix(getComputedStyle(leaf).transform).m42;
            },
            visible,
          );
        const raised = await filedAt(0.05);
        const halfway = await filedAt(0.55);
        assert.ok(raised < halfway && halfway < 0, "The page slides into the sleeve as it enters");
        assert.equal(await filedAt(1.1), 0, "The page settles before the footer");
        assert.equal(await filedAt(0.55), halfway, "Reversing scroll restores the filing position");
      }
      assert.equal(
        await p.$eval(".pdf-page-stack", (e) => e.getAnimations({ subtree: true }).length),
        0,
        "Finite animation releases all effects",
      );
      await p.reload({ waitUntil: "domcontentloaded" });
      await p.waitForSelector(".pdf-page-stack");
      const detached = await p.$(".pdf-page-stack");
      const file = await p.waitForSelector('input[type="file"]');
      await file!.uploadFile(resolve(import.meta.dirname, "../fixtures/demo/single.pdf"));
      await p.waitForSelector('img[alt="Page 1"]');
      assert.equal(await p.$(".pdf-page-stack"), null);
      assert.equal(await detached!.evaluate((e) => e.getAnimations({ subtree: true }).length), 0);
      await p.click('[aria-label="Back to home"]');
      await p.waitForSelector(".pdf-page-stack");
      await p.locator("button::-p-text(Merge PDFs)").click();
      await p.waitForSelector("input[type=file][multiple]");
      assert.equal(await p.$(".pdf-page-stack"), null);
      lifecycle.push(
        "finite unveil; fixed front/entry/order; offscreen pause; pagehide/pageshow; real file entry; workspace cleanup",
      );
    } else {
      await p.waitForFunction(
        (expected) =>
          document.querySelector<HTMLElement>(".pdf-page-stack")!.dataset.artState === expected,
        {},
        mode,
      );
      assert.equal(
        await p.$eval(".pdf-page-stack", (e) => e.getAnimations({ subtree: true }).length),
        0,
      );
      assert.equal(
        await p.$$eval(".pdf-chapter-study", (scenes) =>
          scenes.every((scene) => scene.getAnimations({ subtree: true }).length === 0),
        ),
        true,
      );
      assert.equal(
        await p.$eval(".pdf-filed-document", (e) => e.getAnimations({ subtree: true }).length),
        0,
      );
      assert.equal(await p.$$eval('[data-air-reveal="pending"]', (blocks) => blocks.length), 0);
      lifecycle.push(mode);
    }
    await ctx.close();
  }
  assert.deepEqual(errors, []);
  await writeFile(
    resolve(output, "results.json"),
    JSON.stringify({ layouts, lifecycle, materials, errors }, null, 2),
  );
  console.log(
    `PASS: ${layouts.length} layouts, finite unveiling, lifecycle/fallbacks and real file entry.`,
  );
} finally {
  await browser.close();
}
