/** Real editor operations can leave while a file read or a raster encode is in flight. */
import assert from "node:assert/strict";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { PDFDocument, PDFName, PDFRawStream, decodePDFRawStream, rgb } from "@pdfme/pdf-lib";
import { launch } from "puppeteer-core";
import { createEvidenceDirectory } from "./helpers/evidence-directory.ts";

const dir = createEvidenceDirectory("editor-jobs");
const pdf = await PDFDocument.create();
const pages = Array.from({ length: 6 }, () => pdf.addPage([400, 600]));
// Page 1 receives a pending redaction in the editor. Pages 5 and 6 are truly empty.
pages[1].drawText("1", { x: 10, y: 10, size: 7, color: rgb(1, 0, 0) });
const field = pdf.getForm().createTextField("Initials");
field.addToPage(pages[2], { x: 20, y: 20, width: 40, height: 15, borderWidth: 0 });
const link = pdf.context.register(
  pdf.context.obj({
    Type: "Annot",
    Subtype: "Link",
    Rect: [10, 10, 50, 24],
    Border: [0, 0, 0],
    Dest: [pages[1].ref, PDFName.of("Fit")],
  }),
);
pages[3].node.addAnnot(link);
const file = join(dir, "Page checks.pdf");
await writeFile(file, await pdf.save());
const browser = await launch({
  executablePath:
    process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  defaultViewport: { width: 1440, height: 900 },
});
try {
  const page = await browser.newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await page.goto(process.env.E2E_URL ?? "http://localhost:5173", { waitUntil: "networkidle2" });
  await (await page.waitForSelector('input[type="file"]'))!.uploadFile(file);
  await page.waitForSelector('img[alt="Page 1"]');
  const tool = (name: string) => page.locator('button[aria-label="' + name + '"]').click();
  await tool("Organize");
  // Resolve the held bytes after navigation. An abandoned scan must not even start a worker.
  await page.evaluate(() => {
    // The test restores the native receiver when it resumes the held file read.
    // eslint-disable-next-line @typescript-eslint/unbound-method
    const read = Blob.prototype.arrayBuffer;
    const NativeWorker = Worker;
    let started = 0;
    window.Worker = class extends NativeWorker {
      constructor(url: string | URL, options?: WorkerOptions) {
        super(url, options);
        started++;
      }
    };
    File.prototype.arrayBuffer = async function () {
      delete (File.prototype as Partial<File>).arrayBuffer;
      const bytes = await read.call(this);
      await new Promise<void>((resolve) => Reflect.set(window, "finishScanRead", resolve));
      return bytes;
    };
    Reflect.set(window, "scanWorkerCount", () => {
      window.Worker = NativeWorker;
      return started;
    });
  });
  await page.locator("button::-p-text(Find blank pages)").click();
  await page.waitForFunction(() => Reflect.has(window, "finishScanRead"));
  await tool("Annotate");
  await page.waitForSelector(".editor-organize-panel", { hidden: true });
  const started = await page.evaluate(async () => {
    Reflect.get(window, "finishScanRead")();
    await new Promise(requestAnimationFrame);
    return Reflect.get(window, "scanWorkerCount")();
  });
  assert.equal(started, 0, "Leaving Organize should stop the pending blank scan");

  await tool("Redact");
  const paper = await page.waitForSelector('.editor-paper[role="region"]');
  const box = (await paper!.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.4, box.y + box.height * 0.3, { steps: 4 });
  await page.mouse.up();
  await tool("Organize");
  await page.locator("button::-p-text(Find blank pages)").click();
  await page.waitForFunction(() =>
    Array.from(document.querySelectorAll(".editor-organize-panel button")).some((b) =>
      /Delete \d+ blank/.test(b.textContent ?? ""),
    ),
  );
  const remove = await page.$("button::-p-text(Delete 2 blank pages)");
  assert.ok(remove, "Only the two unmarked pages should be offered for removal");
  await remove.click();
  assert.deepEqual(
    await page.$$eval(".editor-page-organize[data-deleted]", (nodes) =>
      nodes.map((n) => n.getAttribute("aria-label")?.split(",")[0]),
    ),
    ["Page 5", "Page 6"],
  );
  await page.locator("button::-p-text(Reset pending changes)").click();
  await page.click('button[aria-label="Undo"]'); // Remove the pending redaction before testing grayscale.

  await tool("Export");
  await page.waitForSelector('.pdf-proof-paper canvas[aria-label="Final PDF, page 1 of 6"]');
  await page.evaluate(() => {
    const encode = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, "toBlob")!;
    let count = 0;
    Reflect.set(window, "holdNextEncode", () => {
      count = 0;
      Reflect.deleteProperty(window, "finishEncode");
    });
    HTMLCanvasElement.prototype.toBlob = function (callback, ...args) {
      const hold = ++count === 1;
      Reflect.set(window, "previewEncodes", count);
      encode.value.call(
        this,
        (blob: Blob | null) => {
          if (hold) Reflect.set(window, "finishEncode", () => callback(blob));
          else callback(blob);
        },
        ...args,
      );
    };
  });
  await page.click('input[aria-label="Grayscale"]');
  await page.waitForFunction(() => Reflect.has(window, "finishEncode"));
  assert.equal(
    await page.$(".pdf-proof-paper canvas"),
    null,
    "Old proof remained during grayscale preparation",
  );
  await page.evaluate(() => {
    // Observe the running transform's worker after the previous proof has been removed.
    // eslint-disable-next-line @typescript-eslint/unbound-method
    const terminate = Worker.prototype.terminate;
    Reflect.set(
      window,
      "previewReleased",
      new Promise<void>((resolve) => {
        Worker.prototype.terminate = function () {
          Worker.prototype.terminate = terminate;
          terminate.call(this);
          resolve();
        };
      }),
    );
  });
  await page.click('button[aria-label="Close export"]');
  await page.waitForSelector('[data-testid="export-dialog"]', { hidden: true });
  await page.evaluate(() => Reflect.get(window, "finishEncode")());
  await page.waitForFunction(async () => {
    await Reflect.get(window, "previewReleased");
    return true;
  });
  assert.equal(
    await page.evaluate(() => Reflect.get(window, "previewEncodes")),
    1,
    "Dismissed grayscale preview must stop before the next page",
  );
  const cdp = await page.createCDPSession();
  await cdp.send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: dir });
  await page.evaluate(() => Reflect.get(window, "holdNextEncode")());
  await tool("Export");
  await page.waitForFunction(() => Reflect.has(window, "finishEncode"));
  await page.click('input[aria-label="Grayscale"]');
  await page.click('input[aria-label="Compress"]');
  await page.click('input[aria-label="Compress"]');
  await page.evaluate(() => Reflect.get(window, "finishEncode")());
  await page.waitForSelector('.pdf-proof-paper canvas[aria-label="Final PDF, page 1 of 6"]');
  assert.match(
    await page.$eval(".pdf-export-preview-caption", (node) => node.textContent!),
    /Page checks_edited\.pdf/,
  );
  assert.equal(
    await page.evaluate(() => Reflect.get(window, "previewEncodes")),
    1,
    "Superseded preview transforms must not encode another page",
  );
  await page.evaluate(() => Reflect.get(window, "holdNextEncode")());
  await page.click('input[aria-label="Grayscale"]');
  await page.waitForFunction(() => Reflect.has(window, "finishEncode"));
  await page.click("[data-export-download]");
  await page.evaluate(() => Reflect.get(window, "finishEncode")());
  await page.waitForSelector('[data-testid="export-dialog"]', { hidden: true });
  assert.equal(
    await page.evaluate(() => Reflect.get(window, "previewEncodes")),
    pages.length,
    "Download during preview preparation should encode each page exactly once",
  );
  const output = "Page checks_grayscale.pdf";
  for (let attempt = 0; attempt < 100 && !(await readdir(dir)).includes(output); attempt++) {
    await delay(50);
  }
  const downloaded = await PDFDocument.load(await readFile(join(dir, output)));
  const images = downloaded.context
    .enumerateIndirectObjects()
    .map(([, entry]) => entry)
    .filter(
      (entry): entry is PDFRawStream =>
        entry instanceof PDFRawStream &&
        entry.dict.get(PDFName.of("ColorSpace")) === PDFName.of("DeviceRGB"),
    );
  assert.equal(images.length, pages.length);
  for (const image of images) {
    const pixels = decodePDFRawStream(image).decode();
    for (let i = 0; i < pixels.length; i += 3) {
      assert.equal(pixels[i], pixels[i + 1]);
      assert.equal(pixels[i], pixels[i + 2]);
    }
  }
  assert.deepEqual(errors, []);
  console.log(
    "PASS abandoned blank scan, sparse text, form, link, pending mark, cancelled grayscale preview and shared preview/download preparation.",
  );
} finally {
  await browser.close();
}
