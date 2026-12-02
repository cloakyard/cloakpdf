/** Exercise public PDF operations repeatedly with failed parsing, encoding and OCR jobs. */
import assert from "node:assert/strict";
import { PDFDocument } from "@pdfme/pdf-lib";
import { launch } from "puppeteer-core";
import sharp from "sharp";

const smallPdf = await PDFDocument.create();
smallPdf.addPage([320, 430]).drawText("Lightweight selectable text.");
const imagePdf = await PDFDocument.create();
const pixels = Buffer.alloc(256 * 256 * 3);
let noise = 20261202;
for (let i = 0; i < pixels.length; i++) {
  noise ^= noise << 13;
  noise ^= noise >>> 17;
  noise ^= noise << 5;
  pixels[i] = noise & 255;
}
const png = await sharp(pixels, { raw: { width: 256, height: 256, channels: 3 } })
  .png()
  .toBuffer();
const image = await imagePdf.embedPng(png);
imagePdf.addPage([256, 256]).drawImage(image);
const fixtures = {
  lightBytes: Array.from(await smallPdf.save()),
  heavyBytes: Array.from(await imagePdf.save()),
};

const browser = await launch({
  executablePath:
    process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
try {
  const page = await browser.newPage();
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(String(error)));
  await page.goto(process.env.E2E_URL ?? "http://localhost:5173", { waitUntil: "networkidle2" });
  const metrics = await page.evaluate(async ({ lightBytes, heavyBytes }) => {
    const module = (path: string) => import(path);
    const { extractTextGeometry, recognizePageTextGeometry } = await module(
      "/src/utils/layout-extract.ts",
    );
    const { extractPdfText } = await module("/src/utils/ocr-text.ts");
    const { grayscalePdf, compressPdf, redactPdf, erasePdf } = await module(
      "/src/utils/pdf-operations.ts",
    );
    const light = new File([new Uint8Array(lightBytes)], "text.pdf");
    const heavy = new File([new Uint8Array(heavyBytes)], "image.pdf");
    const bad = new File(["Not a PDF"], "bad.pdf");
    const box = { pageIndex: 0, xPct: 0.1, yPct: 0.1, wPct: 0.2, hPct: 0.1, mode: "fill" };
    const NativeWorker = window.Worker;
    const nativeEncode = Object.getOwnPropertyDescriptor(
      HTMLCanvasElement.prototype,
      "toBlob",
    )!.value;
    const live = new Set<Worker>();
    let created = 0;
    let ocrScript: string | undefined;
    let cancelAt: string | undefined;
    let controller = new AbortController();

    window.Worker = class extends NativeWorker {
      constructor(url: URL | string, options?: WorkerOptions) {
        const isOcr = String(url).includes("/worker.min.js");
        super(isOcr && ocrScript ? ocrScript : url, options);
        live.add(this);
        created++;
        if (isOcr)
          this.addEventListener("message", ({ data }) => {
            if (data.status === "progress" && data.action === cancelAt) controller.abort();
          });
      }
      override terminate() {
        live.delete(this);
        super.terminate();
      }
    };

    function check(ok: boolean, detail: string) {
      if (!ok) throw new Error(detail);
    }
    async function fails(operation: Promise<unknown>, name: string) {
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        const rejected = await Promise.race([
          operation.then(
            () => false,
            () => true,
          ),
          new Promise<never>((_, reject) => {
            timer = setTimeout(() => reject(new Error(name + " did not settle")), 8000);
          }),
        ]);
        check(rejected && live.size === 0, name + ": rejected=" + rejected + " live=" + live.size);
      } finally {
        clearTimeout(timer);
      }
    }
    try {
      for (let i = 0; i < 3; i++) {
        await fails(extractTextGeometry(bad), "full text geometry");
        await fails(recognizePageTextGeometry(bad, 1, "eng", controller.signal), "single-page OCR");
        await fails(extractPdfText(bad), "Ask PDF");
        await fails(grayscalePdf(bad), "grayscale");
        await fails(compressPdf(bad), "compression");
      }
      const failedLoadWorkers = created;
      await compressPdf(light);
      check(created === failedLoadWorkers, "a lightweight PDF started a raster worker");
      for (const operation of [extractTextGeometry, extractPdfText]) {
        const reading = new AbortController();
        let progress = 0;
        await fails(
          operation(light, {
            signal: reading.signal,
            onProgress: () => {
              progress++;
              reading.abort();
            },
          }),
          "cancel extraction while reading pages",
        );
        check(progress === 1, "the cancelled text pass kept progressing");
      }
      const canvases: HTMLCanvasElement[] = [];
      HTMLCanvasElement.prototype.toBlob = function (callback) {
        canvases.push(this);
        callback(null);
      };
      for (const [name, operation] of [
        ["grayscale", () => grayscalePdf(light)],
        ["compression", () => compressPdf(heavy)],
        ["redaction", () => redactPdf(light, [box])],
        ["erase", () => erasePdf(light, [box])],
      ] as const) {
        const count = canvases.length;
        await fails(operation(), name + " encode");
        check(canvases.length === count + 1, "encoder was not reached for " + name);
      }

      // Only replace the OCR engine itself. Tesseract's actual startup and job adapter,
      // PDF.js parsing and rendering, canvas encoding, and cleanup all run in Chrome.
      const workerScript = (stalledAction: string, failLanguage = false) => {
        if (ocrScript) URL.revokeObjectURL(ocrScript);
        const script = `onmessage = ({ data: { workerId, jobId, action } }) => {
          const stalled = action === ${JSON.stringify(stalledAction)};
          const failed = ${failLanguage} && action === "loadLanguage";
          postMessage({workerId, jobId, action,
            status: stalled ? "progress" : failed ? "reject" : "resolve",
            data: failed ? "Language unavailable" : {}});
        };`;
        ocrScript = URL.createObjectURL(new Blob([script], { type: "text/javascript" }));
      };
      const recognize = () => recognizePageTextGeometry(light, 1, "eng", controller.signal);
      workerScript("", true);
      await fails(recognize(), "language initialization failure");
      workerScript("");
      await fails(recognize(), "OCR encode failure");
      HTMLCanvasElement.prototype.toBlob = nativeEncode;
      for (const action of ["loadLanguage", "recognize"]) {
        controller = new AbortController();
        cancelAt = action;
        workerScript(action);
        await fails(recognize(), "cancel during " + action);
        check(controller.signal.aborted, "worker did not reach " + action);
      }
      controller = new AbortController();
      cancelAt = undefined;
      workerScript("");
      let pending: BlobCallback | undefined;
      HTMLCanvasElement.prototype.toBlob = function (callback) {
        canvases.push(this);
        pending = callback;
        controller.abort();
      };
      await fails(recognize(), "cancel before OCR encode finished");
      check(!!pending, "OCR did not start encoding");
      pending?.(new Blob());
      check(
        canvases.every((c) => !c.width && !c.height),
        "canvas backing store survived a failure",
      );
      HTMLCanvasElement.prototype.toBlob = nativeEncode;
      const { decodeImageToPngBytes } = await module("/src/utils/pdf/raster.ts");
      const image = await new Promise<Blob>((resolve) =>
        document.createElement("canvas").toBlob((blob) => resolve(blob!), "image/webp"),
      );
      const webp = new File([image], "image.webp", { type: "image/webp" });
      const conversions: Array<HTMLCanvasElement | OffscreenCanvas> = [];
      const offscreenDescriptor = Object.getOwnPropertyDescriptor(window, "OffscreenCanvas")!;
      const offscreenEncode = Object.getOwnPropertyDescriptor(
        OffscreenCanvas.prototype,
        "convertToBlob",
      )!.value;
      try {
        OffscreenCanvas.prototype.convertToBlob = function () {
          conversions.push(this);
          return Promise.reject(new Error("Encoder unavailable"));
        };
        await fails(decodeImageToPngBytes(webp), "offscreen WebP conversion");
        Object.defineProperty(window, "OffscreenCanvas", { configurable: true, value: undefined });
        HTMLCanvasElement.prototype.toBlob = function (callback) {
          conversions.push(this);
          callback(null);
        };
        await fails(decodeImageToPngBytes(webp), "DOM WebP conversion");
        check(
          conversions.length === 2 && conversions.every((c) => !c.width && !c.height),
          "WebP conversion retained canvases",
        );
      } finally {
        Object.defineProperty(window, "OffscreenCanvas", offscreenDescriptor);
        OffscreenCanvas.prototype.convertToBlob = offscreenEncode;
      }
      return {
        failedLoads: 15,
        failedLoadWorkers,
        checkedCanvases: canvases.length + conversions.length,
        liveWorkers: live.size,
      };
    } finally {
      HTMLCanvasElement.prototype.toBlob = nativeEncode;
      window.Worker = NativeWorker;
      live.forEach((worker) => worker.terminate());
      if (ocrScript) URL.revokeObjectURL(ocrScript);
    }
  }, fixtures);
  assert.deepEqual(pageErrors, []);
  console.log("PDF and OCR lifetimes:", metrics);
} finally {
  await browser.close();
}
