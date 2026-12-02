/** Capture rendered figures through Select and verify the actual clipboard and PNG output. */
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { degrees, PDFDocument, PDFName, PDFNumber, rgb } from "@pdfme/pdf-lib";
import { launch } from "puppeteer-core";
import sharp from "sharp";
import { createEvidenceDirectory } from "./helpers/evidence-directory.ts";

const directory = createEvidenceDirectory("figure-capture");
const file = join(directory, "Report.pdf");
const pdf = await PDFDocument.create();
const chart = pdf.addPage([400, 500]);
chart.drawRectangle({ x: 100, y: 200, width: 200, height: 160, color: rgb(0.9, 0.1, 0.1) });
chart.drawText("Figure 2. Total sales", { x: 110, y: 155, size: 16 });
chart.drawRectangle({ x: 0, y: 0, width: 30, height: 500, color: rgb(0, 0, 1) });
const scan = pdf.addPage([400, 500]);
scan.setCropBox(20, 50, 320, 400);
scan.setRotation(degrees(90));
scan.node.set(PDFName.of("UserUnit"), PDFNumber.of(1.5));
// The upper-left quarter in reading coordinates is the lower-left PDF quadrant.
scan.drawRectangle({ x: 20, y: 50, width: 160, height: 200, color: rgb(0, 0.7, 0) });
await writeFile(file, await pdf.save());
const url = process.env.E2E_URL ?? "http://127.0.0.1:5173";
const browser = await launch({
  executablePath:
    process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
try {
  const page = await browser.newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  const context = browser.defaultBrowserContext();
  await context.overridePermissions(new URL(url).origin, [
    "clipboard-read",
    "clipboard-write",
    "clipboard-sanitized-write",
  ]);
  const cdp = await page.createCDPSession();
  await cdp.send("Browser.setDownloadBehavior", {
    behavior: "allow",
    downloadPath: directory,
    eventsEnabled: true,
  });
  const paper = '.editor-paper[role="region"]';
  const figure = 'section[aria-label="Figure capture"]';
  const button = (name: string) => page.locator("button::-p-text(" + name + ")");
  const message = (text: string) =>
    page.waitForFunction(
      (text, selector) => document.querySelector(selector)?.textContent?.includes(text),
      {},
      text,
      figure,
    );
  const clipboard = async () =>
    Buffer.from(
      await page.evaluate(async () => {
        const [item] = await navigator.clipboard.read();
        return Array.from(new Uint8Array(await (await item.getType("image/png")).arrayBuffer()));
      }),
    );
  const point = (x: number, y: number) =>
    page.$eval(
      paper,
      (el, x, y) => {
        const box = el.getBoundingClientRect();
        return { x: box.x + box.width * x, y: box.y + box.height * y };
      },
      x,
      y,
    );
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(url);
  await (await page.waitForSelector("input[type=file]"))!.uploadFile(file);
  await page.locator('button[aria-label="Select text"]').click();
  await page.locator('[aria-label="Selection mode"] button::-p-text(Figure)').click();
  await message("its caption");
  const start = await point(0.125, 0.2),
    end = await point(0.875, 0.8);
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(end.x, end.y, { steps: 4 });
  await page.mouse.up();
  await button("Copy image").click();
  await message("Image copied.");
  const original = await clipboard();
  const image = await sharp(original).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  assert.ok(
    Math.abs(image.info.width - 625) <= 3 && Math.abs(image.info.height - 625) <= 3,
    JSON.stringify(image.info),
  );
  let redPixels = 0,
    captionPixels = 0,
    bluePixels = 0;
  for (let i = 0; i < image.data.length; i += 3) {
    const [r, g, b] = image.data.subarray(i, i + 3);
    if (r > 180 && g < 70 && b < 70) redPixels++;
    if (
      r < 60 &&
      g < 60 &&
      b < 60 &&
      Math.floor(i / 3 / image.info.width) > image.info.height * 0.6
    )
      captionPixels++;
    if (b > 200 && r < 50) bluePixels++;
  }
  assert.ok(
    redPixels > 80000 && captionPixels > 300 && bluePixels === 0,
    JSON.stringify({ redPixels, captionPixels, bluePixels }),
  );
  await page.evaluate(() =>
    Object.defineProperty(navigator.clipboard, "write", {
      configurable: true,
      value: () => Promise.reject(new DOMException("Denied", "NotAllowedError")),
    }),
  );
  await button("Copy image").click();
  await message("Choose Save PNG");
  const downloadComplete = new Promise<void>((resolve, reject) => {
    cdp.on("Browser.downloadProgress", (event) => {
      if (event.state === "completed") resolve();
      if (event.state === "canceled") reject(new Error("PNG download was cancelled"));
    });
  });
  await button("Save PNG").click();
  await message("download requested");
  await downloadComplete;
  const downloaded = join(directory, "Report-page-1-figure.png");
  const saved = await readFile(downloaded, { flag: "r" });
  assert.deepEqual(await sharp(saved).removeAlpha().raw().toBuffer(), image.data);
  await page.evaluate(() => {
    Reflect.deleteProperty(navigator.clipboard, "write");
  });
  const sizes = [
    [320, 568],
    [375, 812],
    [390, 844],
    [430, 932],
    [844, 390],
    [768, 1024],
    [1024, 768],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
  ];
  for (const [width, height] of sizes) {
    await page.setViewport({ width, height });
    await cdp.send("Emulation.setTouchEmulationEnabled", {
      enabled: width <= 1024,
      maxTouchPoints: 5,
    });
    for (const theme of ["light", "dark"]) {
      await page.emulateMediaFeatures([
        { name: "prefers-color-scheme", value: theme },
        { name: "prefers-reduced-motion", value: "reduce" },
      ]);
      await message("px");
      for (const fontSize of ["200%", "100%"]) {
        await page.evaluate(async (size) => {
          document.documentElement.style.fontSize = size;
          await document.fonts.ready;
          await new Promise(requestAnimationFrame);
          await new Promise(requestAnimationFrame);
        }, fontSize);
        // Breakpoint changes remount the inspector. Measure the visible, prepared
        // action in the replacement panel, not an element being detached.
        const measurement = await page.waitForFunction(
          (selector) => {
            const panel = document.querySelector(selector);
            const action = panel?.querySelector<HTMLButtonElement>("button");
            const target = action?.getBoundingClientRect();
            if (!panel || !action || action.disabled || !target?.width || !target.height)
              return null;
            return {
              overflow: Math.max(
                panel.scrollWidth - panel.clientWidth,
                document.documentElement.scrollWidth - innerWidth,
              ),
              touch: matchMedia("(pointer: coarse)").matches,
              target: Math.min(target.width, target.height),
            };
          },
          { polling: "raf", timeout: 5000 },
          figure,
        );
        const layout = (await measurement.jsonValue())!;
        await measurement.dispose();
        assert.ok(
          layout.overflow <= 1 && (!layout.touch || layout.target >= 44),
          JSON.stringify({ width, height, theme, fontSize, layout }),
        );
      }
    }
    if (width === 390 || width === 1440)
      await page.screenshot({ path: join(directory, "figure-" + width + ".png") });
  }
  await page.setViewport({ width: 390, height: 844 });
  await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  await page.locator('[aria-label="Next page"]').click();
  await message("page 2");
  assert.equal(await page.$(figure + " button"), null);
  for (const [x, y] of [
    [0.1, 0.1],
    [0.4, 0.4],
  ]) {
    const p = await point(x, y);
    await page.touchscreen.tap(p.x, p.y);
  }
  await button("Copy image").click();
  await message("Image copied.");
  const rotated = await sharp(await clipboard())
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  assert.ok(
    Math.abs(rotated.info.width - 375) <= 8 && Math.abs(rotated.info.height - 300) <= 8,
    JSON.stringify(rotated.info),
  );
  assert.ok(
    rotated.data.every((v, i) => (i % 3 === 1 ? v >= 175 && v <= 185 : v < 5)),
    "rotated, cropped green quadrant",
  );
  // A transient encoder failure allows the same keyboard-selected region to be retried.
  await page.evaluate(() => {
    const original = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, "toBlob")!;
    HTMLCanvasElement.prototype.toBlob = function (callback) {
      Object.defineProperty(HTMLCanvasElement.prototype, "toBlob", original);
      callback(null);
    };
  });
  await page.focus(paper);
  await page.keyboard.press("Enter");
  await page.keyboard.down("Shift");
  for (let n = 0; n < 5; n++) {
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowDown");
  }
  await page.keyboard.up("Shift");
  await page.keyboard.press("Enter");
  await message("Couldn't prepare");
  await button("Retry image").click();
  await message("px");
  assert.ok(await page.$eval(figure, (el) => document.activeElement === el));
  await button("Copy image").click();
  await message("Image copied.");
  const white = await sharp(await clipboard())
    .removeAlpha()
    .raw()
    .toBuffer();
  assert.ok(
    white.every((value) => value > 245),
    "keyboard selected lower-right white quadrant",
  );
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true }),
  );
  await page.locator('[aria-label="Selection mode"] button::-p-text(Text)').click();
  await page.locator('[aria-label="Selection mode"] button::-p-text(Figure)').click();
  await message("px");
  assert.equal(await page.$eval(figure, (el) => el.textContent?.includes("Copy image")), false);
  assert.ok(await page.$(figure + " button"));
  await page.locator('[aria-label="Previous page"]').click();
  await page.locator('[aria-label="Selection mode"] button::-p-text(Text)').click();
  await button("Select page text").click();
  await page.locator(".pdf-selection-actions button::-p-text(Redact)").click();
  await page.waitForSelector('section[aria-label="Pending privacy marks"]');
  assert.equal(await page.$(figure), null);
  assert.equal(await page.$('[aria-label="Selection mode"]'), null);
  assert.deepEqual(errors, []);
  console.log(
    "PASS figure capture: chart and caption, excluded pixels, clipboard and fallback, 44 responsive/theme/text-size states, rotated image-only page, touch and keyboard.",
  );
} finally {
  await browser.close();
}
