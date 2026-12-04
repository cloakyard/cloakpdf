/** Exercise multi-file order, named chapter archives, and their responsive previews. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { PDFDocument } from "@pdfme/pdf-lib";
import { launch } from "puppeteer-core";
import { addPdfBookmarks } from "../../src/utils/pdf/bookmarks.ts";
import { createEvidenceDirectory } from "./helpers/evidence-directory.ts";

const evidence = createEvidenceDirectory("cloakpdf-scans-chapters");
async function sample(name: string, pageIds: number[], withChapters = false) {
  const pdf = await PDFDocument.create();
  for (const id of pageIds) {
    const page = pdf.addPage([300 + id, 420]);
    page.drawText("Page " + id, { x: 32, y: 338, size: 24 });
  }
  const data = await pdf.save();
  const path = join(evidence, name);
  await writeFile(
    path,
    withChapters
      ? await addPdfBookmarks(new File([data.slice()], name), [
          { title: "Installation", pageIndex: 1 },
          { title: "Connect the cable", pageIndex: 2, level: 2 },
          { title: "Appendix", pageIndex: 3 },
        ])
      : data,
  );
  return path;
}
const [fronts, backs, manual] = await Promise.all([
  sample("fronts.pdf", [1, 3, 5]),
  sample("backs.pdf", [4, 2]),
  sample("field-guide.pdf", [1, 2, 3, 4, 5], true),
]);
const browser = await launch({
  executablePath:
    process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  defaultViewport: { width: 390, height: 844 },
  headless: true,
});
const page = await browser.newPage();
const cdp = await page.createCDPSession();
await cdp.send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: evidence });
const home = process.env.E2E_URL ?? "http://localhost:5173";
const errors: string[] = [];
page.on("pageerror", (error) => errors.push(String(error)));
const pause = () => new Promise((resolve) => setTimeout(resolve, 60));
async function downloaded(name: string) {
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    try {
      return await readFile(join(evidence, name));
    } catch {
      await pause();
    }
  }
  throw new Error("Missing download: " + name);
}
async function pageIds(bytes: Uint8Array) {
  return (await PDFDocument.load(bytes)).getPages().map((p) => p.getWidth() - 300);
}
async function matrix(scope: string, state: string) {
  for (const theme of ["light", "dark"]) {
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: theme }]);
    for (const [width, height] of [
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
    ]) {
      await page.setViewport({ width, height });
      await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: width <= 1024 });
      for (const font of [16, 32]) {
        const fits = await page.$eval(
          scope,
          async (element, size) => {
            document.documentElement.style.fontSize = size + "px";
            await new Promise(requestAnimationFrame);
            return (
              document.documentElement.scrollWidth <= innerWidth + 1 &&
              element.scrollWidth <= element.clientWidth + 1
            );
          },
          font,
        );
        assert.ok(fits, `${state} overflows at ${width}×${height}, ${theme}, ${font}px text`);
        if (font === 16 && (width === 390 || width === 1440)) {
          await page.$eval(scope, (node) =>
            node.scrollIntoView({ block: "center", behavior: "instant" }),
          );
          await page.screenshot({ path: join(evidence, `${state}-${width}-${theme}.png`) });
        }
      }
    }
  }
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "16px";
  });
  await page.setViewport({ width: 390, height: 844 });
  await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true });
}
try {
  await page.goto(home);
  await page.waitForSelector(".pdf-tool-entry-title");
  await page.evaluate(() => {
    const heading = [...document.querySelectorAll(".pdf-tool-entry-title")].find(
      (el) => el.textContent === "Merge PDFs",
    );
    heading!.closest("button")!.click();
  });
  await (await page.waitForSelector('input[type="file"][multiple]'))!.uploadFile(fronts, backs);
  await page.click("::-p-aria(Alternate pages)");
  await page.click("::-p-aria(Reverse backs)");
  await page.waitForFunction(
    () => document.querySelectorAll(".pdf-scan-thumbnail img").length === 4,
  );
  assert.deepEqual(
    await page.$$eval(".pdf-scan-preview li", (nodes) => nodes.map((n) => n.textContent)),
    ["Front 1", "Back 2", "Front 2", "Back 1"],
  );
  assert.match(
    await page.$eval(".pdf-scan-preview", (n) => n.textContent!),
    /unpaired page goes at the end/,
  );
  await matrix(".pdf-scan-options", "scan-pairs");
  await page.click("::-p-aria(Merge 2 files & download)");
  assert.deepEqual(await pageIds(await downloaded("merged.pdf")), [1, 2, 3, 4, 5]);
  await page.click("::-p-aria(Merge & edit)");
  await page.waitForSelector('img[alt="Page 1"]');
  await page.goto(home);
  await (await page.waitForSelector('input[type="file"]'))!.uploadFile(manual);
  await page.waitForSelector('img[alt="Page 1"]');
  await page.click('button[aria-label="Export"]');
  await page.waitForFunction(() => {
    const dialog = document.querySelector('[role="dialog"]');
    return (
      dialog &&
      getComputedStyle(dialog).opacity === "1" &&
      dialog
        .getAnimations({ subtree: true })
        .every((animation) => animation.playState !== "running")
    );
  });
  await page.click('label:has(input[name="export-format"][value="split"])');
  await page.waitForSelector('input[name="split-by"]');
  await page.click('label:has(input[name="split-by"]):last-child');
  const expected = ["Front matter.pdfPage 1", "Installation.pdfPages 2–3", "Appendix.pdfPages 4–5"];
  assert.deepEqual(
    await page.$$eval(".pdf-chapter-list li", (nodes) => nodes.map((n) => n.textContent)),
    expected,
  );
  await matrix(".pdf-chapter-options", "chapter-split");
  await page.click("[data-export-download]");
  await downloaded("field-guide_chapters.zip");
  const archive = join(evidence, "field-guide_chapters.zip");
  assert.deepEqual(
    execFileSync("unzip", ["-Z1", archive], { encoding: "utf8" }).trim().split("\n"),
    ["Front matter.pdf", "Installation.pdf", "Appendix.pdf"],
  );
  for (const [name, pages] of [
    ["Front matter.pdf", [1]],
    ["Installation.pdf", [2, 3]],
    ["Appendix.pdf", [4, 5]],
  ] as const) {
    assert.deepEqual(await pageIds(execFileSync("unzip", ["-p", archive, name])), pages);
  }
  assert.deepEqual(errors, []);
  console.log(
    "✓ Scan preview, reversed interleaving, unpaired page, Merge & edit, chapter filenames/ranges and contents. Both workflows fit 88 viewport/theme/text combinations.",
  );
} finally {
  await browser.close();
}
