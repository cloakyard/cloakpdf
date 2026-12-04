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
const faceColours: Record<string, number[]> = {};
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
          const sheets = [...root.querySelectorAll<HTMLElement>(".pdf-page-stack-sheet")];
          const browse = document.querySelector(".pdf-file-browse")!.getBoundingClientRect();
          return {
            overflow: document.documentElement.scrollWidth > innerWidth + 1,
            contained: sheets.every((sheet) => {
              const b = sheet.getBoundingClientRect();
              return b.left >= 0 && b.right <= innerWidth + 1;
            }),
            count: sheets.length,
            state: root.dataset.artState,
            hidden: root.querySelector(".pdf-page-stack-board")!.getAttribute("aria-hidden"),
            replayHidden: root.querySelector<HTMLButtonElement>(".air-artwork-replay")!.hidden,
            animations: root.getAnimations({ subtree: true }).length,
            input: Boolean(document.querySelector("input[type=file]:not(:disabled)")),
            browseVisible: browse.top >= 0 && browse.bottom <= innerHeight,
            bound: getComputedStyle(document.querySelector("[data-merge-cover]")!).opacity,
          };
        }, text);
        assert.equal(state.overflow, false, JSON.stringify({ width, height, theme, text, state }));
        assert.equal(state.contained, true);
        assert.equal(state.count, 5);
        assert.equal(state.state, "reduced");
        assert.equal(state.hidden, "true");
        assert.equal(state.replayHidden, true);
        assert.equal(state.animations, 0);
        assert.equal(state.input, true);
        if (text === 16) assert.ok(state.browseVisible, `Browse files at ${width}×${height}`);
        assert.equal(state.bound, "1");
        if (width === 1440 && text === 16) {
          const front = await page.$(".pdf-page-stack-front");
          assert.ok(front);
          const { data, info } = await sharp(await front.screenshot())
            .removeAlpha()
            .raw()
            .toBuffer({ resolveWithObject: true });
          const logo = await sharp(
            resolve(import.meta.dirname, `../../public/cloakpdf-mark-${theme}.svg`),
          )
            .removeAlpha()
            .raw()
            .toBuffer({ resolveWithObject: true });
          const sample = (bytes: Uint8Array, width: number, x: number, y: number) => {
            const start = (Math.floor(y) * width + Math.floor(x)) * 3;
            return Array.from(bytes.subarray(start, start + 3));
          };
          // The registered mark is drawn in a 128-unit viewBox. These are inside its
          // solid dog-ear and its illuminated face, clear of the rules and rim.
          const referenceAt = (x: number, y: number) =>
            sample(
              logo.data,
              logo.info.width,
              (logo.info.width * x) / 128,
              (logo.info.height * y) / 128,
            );
          const cobalt = referenceAt(76, 24);
          assert.ok(
            cobalt[2] - cobalt[0] > 70,
            "The reference sample must be inside the blue fold",
          );
          const lightFace = referenceAt(49, 28);
          const face = sample(data, info.width, info.width * 0.55, info.height * 0.29);
          faceColours[theme] = face;
          assert.ok(
            face.every((v, c) => Math.abs(v - lightFace[c]) <= 37),
            `Matte ${theme} page ${face.join(", ")} against registered mark ${lightFace.join(", ")}`,
          );
          const lowerFace = sample(data, info.width, info.width * 0.63, info.height * 0.65);
          assert.ok(
            Math.max(...lowerFace) - Math.min(...lowerFace) < 32,
            `The printed page has a neutral body: ${lowerFace.join(", ")}`,
          );
          let headingPixels = 0;
          for (let y = Math.floor(info.height * 0.16); y < info.height * 0.27; y++) {
            for (let x = Math.floor(info.width * 0.15); x < info.width * 0.53; x++) {
              if (sample(data, info.width, x, y).every((v, c) => Math.abs(v - cobalt[c]) <= 10))
                headingPixels++;
            }
          }
          assert.ok(
            headingPixels > info.width * info.height * 0.001,
            `The ${theme} printed heading carries the mark's cobalt (${cobalt.join(", ")}): ${headingPixels} painted pixels`,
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
          [".pdf-page-stack-front", "#workbench"].map((s) => {
            const b = document.querySelector(s)!.getBoundingClientRect();
            return { x: b.x, y: b.y, width: b.width, height: b.height };
          }),
        );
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
      assert.deepEqual(await geometry(), before, "Front sheet and real entry must remain anchored");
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
        await p.$eval(".pdf-merge-study", (e) => e.getAnimations({ subtree: true }).length),
        0,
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
    JSON.stringify({ layouts, lifecycle, faceColours, errors }, null, 2),
  );
  console.log(
    `PASS: ${layouts.length} layouts, finite unveiling, lifecycle/fallbacks and real file entry.`,
  );
} finally {
  await browser.close();
}
