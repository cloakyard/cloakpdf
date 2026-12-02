/** Real page-scoped OCR and continued table capture, through the shipping editor. */
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { PDFDocument } from "@pdfme/pdf-lib";
import { launch } from "puppeteer-core";
import sharp from "sharp";
import { createEvidenceDirectory } from "./helpers/evidence-directory.ts";

const output = createEvidenceDirectory("table-continuation");
const pdf = await PDFDocument.create();
for (const [label, amount] of [
  ["North", "24"],
  ["South", "58"],
]) {
  const page = pdf.addPage([400, 500]);
  for (const [x, y, text] of [
    [50, 390, "Region"],
    [245, 390, "Units"],
    [50, 360, label],
    [245, 360, amount],
  ] as const)
    page.drawText(text, { x, y, size: 16 });
}
const image = await sharp(
  Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000"><rect width="100%" height="100%" fill="white"/><g font-family="Arial" font-size="32" fill="black"><text x="100" y="220">Region</text><text x="490" y="220">Units</text><text x="100" y="280">West</text><text x="490" y="280">72</text></g></svg>',
  ),
)
  .png()
  .toBuffer();
pdf
  .addPage([400, 500])
  .drawImage(await pdf.embedPng(image), { x: 0, y: 0, width: 400, height: 500 });
pdf.addPage([400, 500]);
pdf.addPage([400, 500]).drawText("Appendix", { x: 50, y: 390, size: 16 });
const file = join(output, "regional report.pdf");
await writeFile(file, await pdf.save());
const url = process.env.E2E_URL ?? "http://127.0.0.1:5173";
const browser = await launch({
  headless: true,
  executablePath:
    process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
try {
  const page = await browser.newPage();
  const cdp = await page.createCDPSession();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  const button = (name: string) => page.locator("button::-p-text(" + name + ")");
  const awaitState = (text: string) =>
    page.waitForFunction(
      (text) => document.querySelector(".pdf-selecttext-panel")?.textContent?.includes(text),
      { timeout: 100000 },
      text,
    );
  const cells = () =>
    page.$$eval(".pdf-table-preview tbody tr", (rows) =>
      rows.map((row) => Array.from(row.cells, (cell) => cell.textContent)),
    );
  await browser
    .defaultBrowserContext()
    .overridePermissions(new URL(url).origin, [
      "clipboard-read",
      "clipboard-write",
      "clipboard-sanitized-write",
    ]);
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(url);
  await (await page.waitForSelector("input[type=file]"))!.uploadFile(file);
  await page.locator('button[aria-label="Select text"]').click();
  await button("Capture a table").click();
  await page.waitForSelector('section[aria-label="Table capture"]');
  const paper = page.locator('.editor-paper[role="region"]');
  const bounds = await paper.map((e) => e.getBoundingClientRect().toJSON()).wait();
  await page.mouse.move(bounds.x + bounds.width * 0.08, bounds.y + bounds.height * 0.13);
  await page.mouse.down();
  await page.mouse.move(bounds.x + bounds.width * 0.89, bounds.y + bounds.height * 0.35, {
    steps: 4,
  });
  await page.mouse.up();
  await awaitState("2 rows × 2 columns");
  await button("Add next page").click();
  await awaitState("4 rows × 2 columns");
  assert.deepEqual(await cells(), [
    ["Region", "Units"],
    ["North", "24"],
    ["Region", "Units"],
    ["South", "58"],
  ]);
  await page.click('section[aria-label="Table capture"] input[type="checkbox"]');
  await awaitState("3 rows × 2 columns");
  await button("Copy table").click();
  await awaitState("Table copied.");
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "Region\tUnits\nNorth\t24\nSouth\t58",
  );

  const sizes = [
    [320, 568],
    [375, 812],
    [390, 844],
    [430, 932],
    [535, 320],
    [536, 320],
    [537, 320],
    [568, 320],
    [844, 390],
    [768, 1024],
    [1024, 768],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
  ];
  const matrix = async (name: string, selector: string) => {
    for (const [width, height] of sizes) {
      await page.setViewport({ width, height });
      await cdp.send("Emulation.setTouchEmulationEnabled", {
        enabled: width <= 1024,
        maxTouchPoints: 5,
      });
      for (const [theme, root] of [
        ["light", 16],
        ["light", 32],
        ["dark", 16],
        ["dark", 32],
      ] as const) {
        await page.evaluate(
          ({ theme, root }) => {
            document.documentElement.dataset.airTheme = theme;
            document.documentElement.style.fontSize = root + "px";
          },
          { theme, root },
        );
        await page.waitForSelector(selector, { visible: true });
        const measured = await page.evaluate(async () => {
          await new Promise(requestAnimationFrame);
          await new Promise(requestAnimationFrame);
          const region = document.querySelector<HTMLElement>(
            '.editor-properties__body,.editor-mobile-sheet__body[aria-label="Tool controls"]',
          )!;
          return Math.max(
            region.scrollWidth - region.clientWidth,
            document.documentElement.scrollWidth - innerWidth,
          );
        });
        assert.ok(measured <= 2, JSON.stringify({ name, width, height, theme, root, measured }));
        if (root === 16 && theme === "light" && [390, 844, 1440].includes(width)) {
          await page.screenshot({
            path: join(output, name.replaceAll(" ", "-") + "-" + width + ".png"),
          });
        }
      }
    }
    await page.evaluate(() => document.documentElement.style.removeProperty("font-size"));
  };
  await matrix("continued table", ".pdf-table-preview");
  await button("Add next page").click();
  await awaitState("Recognize this page");
  await matrix("recognition", 'section[aria-label="No selectable text"]');
  await page.setViewport({ width: 375, height: 812 });
  await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  // Force a failed local read and an explicitly interrupted read, then run
  // genuine OCR. Both should leave the captured pages and resume point intact.
  await page.evaluate(() => {
    // eslint-disable-next-line @typescript-eslint/unbound-method
    const original = File.prototype.arrayBuffer;
    File.prototype.arrayBuffer = function () {
      File.prototype.arrayBuffer = original;
      return Promise.reject(new Error("Simulated read failure"));
    };
  });
  await button("Recognize this page").click();
  await awaitState("Couldn't recognize this page");
  await page.evaluate(() => {
    // eslint-disable-next-line @typescript-eslint/unbound-method
    const original = File.prototype.arrayBuffer;
    File.prototype.arrayBuffer = function () {
      File.prototype.arrayBuffer = original;
      return new Promise<ArrayBuffer>((resolve) => {
        window.addEventListener("resume-capture-test-read", () => resolve(original.call(this)), {
          once: true,
        });
        document.documentElement.dataset.captureTestRead = "paused";
      });
    };
  });
  await button("Recognize this page").click();
  await page.waitForFunction(() => document.documentElement.dataset.captureTestRead === "paused");
  await page.setViewport({ width: 1440, height: 900 });
  await awaitState("Cancel recognition");
  await page.setViewport({ width: 375, height: 812 });
  await awaitState("Cancel recognition");
  await button("Cancel recognition").click();
  await page.evaluate(() => window.dispatchEvent(new Event("resume-capture-test-read")));
  assert.equal(
    await page.evaluate(() => document.activeElement?.textContent?.trim()),
    "Recognize this page",
  );
  await button("Recognize this page").click();
  await page.setViewport({ width: 1440, height: 900 });
  await awaitState("4 rows × 2 columns");
  await page.setViewport({ width: 375, height: 812 });
  assert.deepEqual(await cells(), [
    ["Region", "Units"],
    ["North", "24"],
    ["South", "58"],
    ["West", "72"],
  ]);
  await button("Copy table").click();
  await awaitState("Table copied.");
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "Region\tUnits\nNorth\t24\nSouth\t58\nWest\t72",
  );
  await button("Remove page 3 from table").click();
  await awaitState("3 rows × 2 columns");
  await button("Add next page").click();
  await awaitState("4 rows × 2 columns");
  await button("Add next page").click();
  await awaitState("Recognize this page");
  await button("Recognize this page").click();
  await awaitState("No words found");
  await button("Back to captured table").click();
  await awaitState("4 rows × 2 columns");
  await page.click('button[aria-label="Next page"]');
  await awaitState("Recognize this page");
  await page.click('button[aria-label="Next page"]');
  await awaitState("This page is outside the captured table.");
  await page.focus('.editor-paper[role="region"]');
  await page.keyboard.press("Enter");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await button("Return to captured table").click();
  await awaitState("4 rows × 2 columns");
  await button("Capture a table").click();
  await button("Select page text").click();
  const words = await page.$eval("#selected-page-text", (e) => (e as HTMLTextAreaElement).value);
  assert.match(words, /West/);
  assert.doesNotMatch(words, /North|South/);
  // A fresh scanned document opens directly into capture from task search on
  // a phone. There is no earlier capture or saved selection to resume.
  const fresh = await PDFDocument.create();
  const [scanned] = await fresh.copyPages(pdf, [2]);
  fresh.addPage(scanned);
  const scannedFile = join(output, "scanned report.pdf");
  await writeFile(scannedFile, await fresh.save());
  const phone = await browser.newPage();
  phone.on("pageerror", (error) => errors.push(String(error)));
  await phone.setViewport({ width: 390, height: 844, hasTouch: true });
  await phone.goto(url);
  await (await phone.waitForSelector("input[type=file]"))!.uploadFile(scannedFile);
  await phone.locator('button[aria-label="All tools"]').click();
  await phone.type("#mobile-editor-tool-search", "copy a table");
  await phone.locator('.editor-mobile-tool-list [aria-label="Capture a table"]').click();
  await phone.locator("button::-p-text(Recognize this page)").click();
  await phone.waitForSelector('section[aria-label="Table capture"]', { timeout: 90000 });
  assert.equal(
    await phone.$eval(".pdf-selecttext-panel button[aria-pressed]", (button) =>
      button.getAttribute("aria-pressed"),
    ),
    "true",
  );
  const sheet = await phone.$eval('.editor-paper[role="region"]', (node) =>
    node.getBoundingClientRect().toJSON(),
  );
  await phone.touchscreen.tap(sheet.x + sheet.width * 0.08, sheet.y + sheet.height * 0.13);
  await phone.touchscreen.tap(sheet.x + sheet.width * 0.89, sheet.y + sheet.height * 0.35);
  await phone.waitForSelector(".pdf-table-preview tbody td");
  await phone.locator("button::-p-text(Copy table)").click();
  await phone.waitForFunction(() =>
    document.getElementById("capture-copy-status")?.textContent?.includes("Table copied."),
  );
  assert.equal(
    await phone.evaluate(() => navigator.clipboard.readText()),
    "Region\tUnits\nWest\t72",
  );
  assert.deepEqual(errors, []);
  console.log(
    "PASS continued table and single-page OCR: 120 responsive states, native and scanned pages, empty page, cached navigation, combined clipboard, and direct mobile search to scanned table.",
  );
} finally {
  await browser.close();
}
