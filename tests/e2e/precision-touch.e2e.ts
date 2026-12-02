/** Drive native touch events on the shipping canvas and check the pixels the user sees. */
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { PDFDocument, rgb } from "@pdfme/pdf-lib";
import { launch } from "puppeteer-core";
import { createEvidenceDirectory } from "./helpers/evidence-directory.ts";

const evidence = createEvidenceDirectory("precision-touch");
const fixture = join(evidence, "precision.pdf");
const pdf = await PDFDocument.create();
const sheet = pdf.addPage([400, 500]);
sheet.drawRectangle({ x: 0, y: 0, width: 200, height: 500, color: rgb(0.1, 0.65, 0.25) });
sheet.drawRectangle({ x: 200, y: 0, width: 200, height: 500, color: rgb(0.95, 0.75, 0.1) });
await writeFile(fixture, await pdf.save());
const browser = await launch({
  executablePath:
    process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
try {
  const page = await browser.newPage();
  const cdp = await page.createCDPSession();
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  const viewport = (width: number, height: number) =>
    page.setViewport({ width, height, deviceScaleFactor: 2, hasTouch: true });
  const settle = () =>
    page.evaluate(async () => {
      for (let i = 0; i < 4; i++) await new Promise(requestAnimationFrame);
    });
  await viewport(1440, 900);
  await page.goto(process.env.E2E_URL ?? "http://127.0.0.1:5173");
  await (await page.waitForSelector("input[type=file]"))!.uploadFile(fixture);
  const tool = async (name: string) => {
    await page.locator('button[aria-label="' + name + '"]').click();
    await settle();
  };
  const point = (x: number, y: number) =>
    page.$eval(
      ".editor-paper",
      (e, x, y) => {
        const r = e.getBoundingClientRect();
        return { x: r.x + x * r.width, y: r.y + y * r.height };
      },
      x,
      y,
    );
  const touch = (
    type: "touchStart" | "touchMove" | "touchEnd" | "touchCancel",
    ...points: { x: number; y: number }[]
  ) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: points.map((p, i) => ({ ...p, id: i + 1 })),
    });
  const hidden = () =>
    page.$eval(".editor-touch-magnifier", (e) => (e as HTMLCanvasElement).hidden);
  const lens = async (finger: { x: number; y: number }) => {
    await page.waitForSelector(".editor-touch-magnifier:not([hidden])");
    await settle();
    return page.$eval(
      ".editor-touch-magnifier",
      (n, finger) => {
        const c = n as HTMLCanvasElement;
        const r = c.getBoundingClientRect(),
          s = c.parentElement!.getBoundingClientRect();
        const color = (x: number) =>
          Array.from(
            c.getContext("2d")!.getImageData(c.width / 2 + x * devicePixelRatio, c.height / 2, 1, 1)
              .data,
          ).slice(0, 3);
        return {
          fits:
            r.left >= Math.max(0, s.left) &&
            r.top >= Math.max(0, s.top) &&
            r.right <= Math.min(innerWidth, s.right) &&
            r.bottom <= Math.min(innerHeight, s.bottom),
          clears:
            finger.x < r.left - 10 ||
            finger.x > r.right + 10 ||
            finger.y < r.top - 10 ||
            finger.y > r.bottom + 10,
          center: color(0),
          left: color(-15),
          right: color(15),
          overflow: document.documentElement.scrollWidth > innerWidth + 1,
        };
      },
      finger,
    );
  };
  const drag = async (x: number, y: number, x2: number, y2: number) => {
    const a = await point(x, y),
      b = await point(x2, y2);
    await touch("touchStart", a);
    await touch("touchMove", b);
    await lens(b);
    await touch("touchEnd");
    await settle();
    assert(await hidden());
  };
  await tool("Crop");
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
    await viewport(width, height);
    for (const theme of ["light", "dark"]) {
      await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: theme }]);
      for (const size of [16, 32]) {
        await page.evaluate((size) => {
          document.documentElement.style.fontSize = size + "px";
        }, size);
        await settle();
        const a = await point(0.5, 0.23);
        await touch("touchStart", a);
        const read = await lens(a);
        assert(
          read.fits && read.clears && !read.overflow,
          JSON.stringify({ width, height, theme, size, read }),
        );
        // The green/yellow boundary at x=50% must bisect the magnified view.
        assert(
          read.left[1] > read.left[0] * 2 && read.right[0] > read.right[1],
          JSON.stringify({ width, height, read }),
        );
        if (width === 390 && theme === "dark" && size === 16)
          await page.screenshot({ path: join(evidence, "phone-lens.png") });
        await touch("touchCancel");
        await settle();
        assert(await hidden());
      }
    }
  }
  await viewport(1440, 900);
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "";
  });
  await settle();
  await drag(0.2, 0.2, 0.7, 0.65);
  const margin = (edge: string) =>
    page.$eval("#crop-" + edge, (e) => Number((e as HTMLInputElement).value));
  assert(Math.abs((await margin("right")) - 30) < 0.5);
  await drag(0.7, 0.425, 0.8, 0.425);
  assert(Math.abs((await margin("right")) - 20) < 0.5);
  assert(Math.abs((await margin("left")) - 20) < 0.5);
  // Grab the outer part of an Air touch target while zoomed. Missing the edge
  // must not replace the crop with a tiny new rectangle.
  await page.focus(".editor-paper");
  await page.keyboard.press("+");
  await settle();
  const rightGrip = await point(0.8, 0.425);
  const zoomedEnd = await point(0.84, 0.425);
  await touch("touchStart", { x: rightGrip.x + 22, y: rightGrip.y });
  await touch("touchMove", zoomedEnd);
  await touch("touchEnd");
  await settle();
  assert(
    Math.abs((await margin("right")) - 16) < 0.5,
    "Outer part of a zoomed crop handle must resize",
  );
  await page.keyboard.press("0");
  await settle();
  await drag(0.84, 0.425, 0.8, 0.425);
  // A second finger cancels the edit and gives the gesture to the viewport.
  const a = await point(0.8, 0.425),
    b = await point(0.86, 0.425),
    c = await point(0.45, 0.45);
  await touch("touchStart", a);
  await touch("touchMove", b);
  await lens(b);
  await touch("touchStart", b, c);
  await settle();
  assert(await hidden());
  await touch("touchEnd");
  await settle();
  assert(Math.abs((await margin("right")) - 20) < 0.5);
  // A crop that touches the top of the page must keep a visible, reachable grip.
  await page.locator("#crop-top").fill("0");
  await settle();
  const topGrip = await point(0.5, 0);
  const insetColor = await page.$eval(".editor-paper canvas", (e) => {
    const c = e as HTMLCanvasElement;
    const pixelY = (6 * c.height) / c.getBoundingClientRect().height;
    return Array.from(c.getContext("2d")!.getImageData(c.width / 2, pixelY, 1, 1).data);
  });
  assert.deepEqual(insetColor, [255, 255, 255, 255], "Entire grip remains on paper at the edge");
  await touch("touchStart", { x: topGrip.x, y: topGrip.y + 42 });
  await touch("touchMove", await point(0.5, 0.15));
  await touch("touchEnd");
  await settle();
  assert(Math.abs((await margin("top")) - 15) < 0.5, "Paper edge keeps a 44px inward touch target");
  assert(Math.abs((await margin("left")) - 20) < 0.5);
  // Mouse and keyboard retain their ordinary, unobscured views.
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move(b.x, b.y);
  await settle();
  assert(await hidden());
  await page.mouse.up();
  await page.focus("#crop-right");
  await page.keyboard.press("ArrowUp");
  assert(await hidden());
  await tool("Redact");
  await drag(0.1, 0.3, 0.4, 0.5);
  const alpha = (x: number, y: number) =>
    page.$eval(
      ".editor-paper > canvas",
      (e, x, y) => {
        const c = e as HTMLCanvasElement;
        return c.getContext("2d")!.getImageData(c.width * x, c.height * y, 1, 1).data[3];
      },
      x,
      y,
    );
  assert((await alpha(0.25, 0.4)) > 180);
  assert.equal(await alpha(0.46, 0.4), 0);
  await drag(0.4, 0.4, 0.55, 0.4);
  assert.equal(await page.$$eval(".pdf-mark-list li", (es) => es.length), 1);
  assert((await alpha(0.46, 0.4)) > 180);
  await page.locator('[aria-label="Undo"]').click();
  await settle();
  assert.equal(await alpha(0.46, 0.4), 0);
  assert((await alpha(0.25, 0.4)) > 180);
  // The keyboard disclosure edits the same selected box. Typing and validation
  // stay local until Update; the resulting geometry is one undoable operation.
  const adjustBox = ".pdf-redaction-position button[aria-expanded]";
  const updateBox = '.pdf-redaction-position button[type="submit"]';
  await page.focus(adjustBox);
  await page.keyboard.press("Enter");
  await page.locator("#redaction-box-right").fill("");
  assert.ok(await page.$eval(updateBox, (n) => (n as HTMLButtonElement).disabled));
  assert.equal(await alpha(0.46, 0.4), 0);
  await page.locator("#redaction-box-right").fill("40");
  for (const [width, height] of sizes) {
    await viewport(width, height);
    for (const theme of ["light", "dark"]) {
      await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: theme }]);
      for (const size of [16, 32]) {
        await page.evaluate((n) => {
          document.documentElement.style.fontSize = n + "px";
        }, size);
        await settle();
        await page.$eval("#redaction-box-right", (n) => n.scrollIntoView({ block: "nearest" }));
        const field = await page.$eval("#redaction-box-right", (n) => {
          const input = n as HTMLInputElement;
          const box = input.getBoundingClientRect();
          return {
            value: input.value,
            width: box.width,
            height: box.height,
            overflow: document.documentElement.scrollWidth > innerWidth + 1,
          };
        });
        assert.equal(field.value, "40", "An unapplied value survives responsive reflow");
        assert(
          !field.overflow && field.width >= 44 && field.height >= 44,
          JSON.stringify({ width, height, theme, size, field }),
        );
        if (width === 390 && theme === "dark" && size === 16)
          await page.screenshot({ path: join(evidence, "phone-redaction-fields.png") });
      }
    }
  }
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "";
  });
  await viewport(390, 844);
  await settle();
  assert.equal(await alpha(0.46, 0.4), 0);
  assert.ok(
    await page.$eval(".pdf-mark-list [aria-current]", (n) => n.textContent?.includes("Box 1")),
  );
  await page.focus(updateBox);
  await page.keyboard.press("Enter");
  await page.waitForFunction(
    (selector) => document.activeElement?.matches(selector),
    {},
    adjustBox,
  );
  await settle();
  assert.ok((await alpha(0.46, 0.4)) > 180);
  await viewport(1440, 900);
  await page.locator('[aria-label="Undo"]').click();
  await settle();
  assert.equal(await alpha(0.46, 0.4), 0);
  assert.ok((await alpha(0.25, 0.4)) > 180, "One Undo restores the previous box geometry");
  const inside = await point(0.25, 0.4);
  await touch("touchStart", inside);
  const masked = await lens(inside);
  const composite = await page.$eval(".editor-paper", (paper) => {
    const photo = paper.querySelector("img")!,
      overlay = paper.querySelector("canvas")!;
    const sample = document.createElement("canvas").getContext("2d")!;
    sample.drawImage(photo, photo.naturalWidth * 0.25, photo.naturalHeight * 0.4, 1, 1, 0, 0, 1, 1);
    sample.drawImage(overlay, overlay.width * 0.25, overlay.height * 0.4, 1, 1, 0, 0, 1, 1);
    return Array.from(sample.getImageData(0, 0, 1, 1).data).slice(0, 3);
  });
  assert.deepEqual(masked.center, composite, "Lens includes the PDF and pending redaction");
  await touch("touchCancel");
  await settle();
  assert(await hidden());
  // Switch tools with capture held; the old draft cannot commit on release.
  await touch("touchStart", await point(0.65, 0.56));
  await touch("touchMove", await point(0.85, 0.7));
  await page.$eval('button[aria-label="Crop"]', (e) => (e as HTMLButtonElement).click());
  await settle();
  assert(await hidden());
  await touch("touchEnd");
  await tool("Redact");
  assert.equal(await page.$$eval(".pdf-mark-list li", (es) => es.length), 1);
  assert.deepEqual(errors, []);
  console.log(
    "PASS 44 lens and 44 redaction field layouts, zoomed and edge touch targets, pixel sampling, finger clearance, committed/cancelled resize, keyboard editing and Undo.",
  );
} finally {
  await browser.close();
}
