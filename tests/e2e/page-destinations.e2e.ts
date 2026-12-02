/** Exercise the page picker using real catalog labels and internal outline destinations. */
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { PDFDict, PDFDocument, PDFName, PDFString } from "@pdfme/pdf-lib";
import { launch } from "puppeteer-core";
import { addPdfBookmarks } from "../../src/utils/pdf/bookmarks.ts";
import { closeTestBrowser } from "./helpers/close-browser.ts";
import { createEvidenceDirectory } from "./helpers/evidence-directory.ts";

const evidence = createEvidenceDirectory("page-destinations");
const pdf = await PDFDocument.create();
for (let i = 1; i <= 8; i++)
  pdf
    .addPage([400, 520])
    .drawText(`Section navigation · PDF page ${i}`, { x: 40, y: 440, size: 14 });
pdf.catalog.set(
  PDFName.of("PageLabels"),
  pdf.context.obj({
    Nums: [
      0,
      { S: "r" },
      4,
      { S: "D" },
      6,
      { S: "D", P: PDFString.of("A-"), St: 3 },
      7,
      { S: "r", St: 2 },
    ],
  }),
);
const written = await addPdfBookmarks(
  new File([new Uint8Array(await pdf.save())], "Manual.pdf", { type: "application/pdf" }),
  [
    { title: "Overview", pageIndex: 1 },
    { title: "Overview", pageIndex: 4 },
    { title: "Appendix B", pageIndex: 7 },
    ...Array.from({ length: 24 }, (_, i) => ({
      title: `Long section ${i + 1}: ${"manual".repeat(14)}`,
      pageIndex: i % 8,
    })),
  ],
);
const fixture = join(evidence, "Manual.pdf");
await writeFile(fixture, written);
const browser = await launch({
  headless: true,
  executablePath:
    process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
try {
  const page = await browser.newPage();
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(process.env.E2E_URL ?? "http://localhost:5173");
  await (await page.waitForSelector("input[type=file]"))!.uploadFile(fixture);
  const jump = 'button[aria-label="Go to page"]',
    dialog = ".pdf-page-jump-dialog",
    field = dialog + ' input[name="page"]';
  const options = dialog + " .pdf-page-destinations button";
  const open = async () => {
    await page.locator(jump).click();
    await page.waitForSelector(field);
  };
  const fill = async (q: string) => {
    await page.locator(field).fill(q);
  };
  const enter = () => page.keyboard.press("Enter");
  const at = async (ordinal: number) => {
    await page.waitForSelector(dialog, { hidden: true });
    await page.waitForSelector(`img[alt="Page ${ordinal}"]`);
    await page.waitForFunction((sel) => document.activeElement?.matches(sel), {}, jump);
  };
  await page.locator('[aria-label="Page numbers"]').click();
  await page.locator("#number-startNumber").fill("17");
  await open();
  await fill("IV");
  await enter();
  await at(4);
  await open();
  await fill("1");
  await enter();
  await page.waitForFunction((sel) => document.activeElement?.matches(sel), {}, options);
  assert.equal(await page.$eval(options, (el) => el.textContent?.includes("PDF page 1")), true);
  await page.locator(options + "::-p-text(Page label · PDF page 5)").click();
  await at(5);
  await open();
  await fill("1");
  await enter();
  await page.waitForFunction((sel) => document.activeElement?.matches(sel), {}, options);
  await enter();
  await at(1);
  await open();
  await fill("overview");
  await enter();
  await page.waitForFunction((sel) => document.activeElement?.matches(sel), {}, options);
  await page.keyboard.press("Tab");
  await enter();
  await at(5);
  await open();
  await fill("APPENDIX B");
  await enter();
  await at(8);
  await open();
  await fill("ii");
  await enter();
  await page.waitForFunction((sel) => document.activeElement?.matches(sel), {}, options);
  await page.locator(options + "::-p-text(Page label · PDF page 8)").click();
  await at(8);
  await open();
  // Composition and Clear both keep keyboard users in the search field.
  await page.$eval(field, (el) =>
    el.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true })),
  );
  await fill("a-3");
  assert.equal(await page.$$eval(options, (els) => els.length), 20);
  await page.$eval(field, (el) =>
    el.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true })),
  );
  await page.waitForFunction((sel) => document.querySelectorAll(sel).length === 1, {}, options);
  await page.locator('button[aria-label="Clear page search"]').click();
  assert.equal(
    await page.$eval(
      field,
      (el) => document.activeElement === el && !(el as HTMLInputElement).value,
    ),
    true,
  );
  await fill("a-3");
  await enter();
  await at(7);
  assert.equal(
    await page.$eval("#number-startNumber", (el) => (el as HTMLInputElement).value),
    "17",
  );
  await open();
  await fill("missing title");
  await enter();
  await page.waitForSelector(dialog + ' [role="alert"]');
  await page.keyboard.press("Escape");
  await at(7);
  // Rewriting the outline changes the bytes in-place. The picker must read the new revision.
  await page.locator('button[aria-label="Bookmarks"]').click();
  const title = 'input[aria-label="Bookmark title"]';
  await page.waitForFunction(
    (sel) => (document.querySelector(sel) as HTMLInputElement)?.value === "Overview",
    {},
    title,
  );
  await page.locator(title).fill("References");
  await page.locator(".pdf-bookmarks-panel .air-button--primary").click();
  await page.waitForFunction(() =>
    document.querySelector(".pdf-bookmarks-panel")?.textContent?.includes("Outline saved."),
  );
  await open();
  await fill("references");
  await page.waitForFunction(
    (sel) => document.querySelector(sel)?.textContent?.includes("References"),
    {},
    options,
  );
  await enter();
  await at(2);
  await open();
  await fill("overview");
  await enter();
  await at(5);
  await open();
  await fill("long section");
  await page.waitForFunction((sel) => document.querySelectorAll(sel).length === 20, {}, options);
  await page.locator("button::-p-text(Show more destinations)").click();
  await page.waitForFunction(
    (sel) => document.activeElement === document.querySelectorAll(sel)[20],
    {},
    options,
  );
  assert.equal(await page.$$eval(options, (n) => n.length), 24);

  // Narrowing a long outline must not move the field under the user's finger.
  await page.setViewport({ width: 390, height: 844 });
  const measureField = () =>
    page.$eval(field, (input) => {
      const box = input.getBoundingClientRect();
      return {
        y: box.y,
        reachable: document.elementFromPoint(box.x + 10, box.y + box.height / 2) === input,
      };
    });
  const initial = await measureField();
  assert.ok(initial.reachable, "Loading more results hid the page field");
  for (const [query, count] of [
    ["Appendix B", 1],
    ["absent", 0],
    ["long", 20],
  ] as const) {
    await fill(query);
    await page.waitForFunction(
      ({ selector, length }) => document.querySelectorAll(selector).length === length,
      {},
      { selector: options, length: count },
    );
    const changed = await measureField();
    assert.ok(
      changed.reachable && Math.abs(changed.y - initial.y) <= 1,
      "Filtering moved or obscured the page field",
    );
  }
  assert.equal(await page.$eval(".pdf-page-jump-results", (list) => list.scrollTop), 0);
  assert.equal(
    await page.$eval(".pdf-page-jump-context p", (node) => node.textContent),
    "Page 5 of 8 · 1",
  );

  const sizes = [
    [320, 568],
    [375, 812],
    [390, 844],
    [430, 932],
    [535, 320],
    [844, 390],
    [768, 1024],
    [1024, 768],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
  ];
  const report = [];
  for (const [width, height] of sizes)
    for (const theme of ["light", "dark"])
      for (const root of [16, 32]) {
        await page.setViewport({ width, height });
        await page.emulateMediaFeatures([
          { name: "prefers-color-scheme", value: theme },
          { name: "prefers-reduced-motion", value: "reduce" },
        ]);
        await page.evaluate(
          ({ theme, root }) => {
            document.documentElement.dataset.airTheme = theme;
            document.documentElement.style.fontSize = root + "px";
          },
          { theme, root },
        );
        await page.focus(options);
        const row = await page.$eval(options, (el) => {
          el.scrollIntoView({ block: "center" });
          const box = el.getBoundingClientRect(),
            form = el.closest("form")!,
            target = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
          return {
            rowHeight: box.height,
            reachable: el.contains(target),
            scroll: form.scrollWidth - form.clientWidth,
            outside: document.documentElement.scrollWidth - innerWidth,
          };
        });
        assert.ok(
          row.rowHeight >= 44 && row.reachable && row.scroll <= 2 && row.outside <= 2,
          JSON.stringify({ width, height, theme, root, row }),
        );
        report.push({ width, height, theme, root, ...row });
        if (theme === "light" && root === 16 && [390, 844, 1440].includes(width))
          await page.screenshot({ path: join(evidence, `labels-${width}.png`) });
      }
  await writeFile(join(evidence, "layouts.json"), JSON.stringify(report));
  // Labels are browsable even when a document has no bookmarks to suggest.
  const labelsOnly = join(evidence, "Printed labels.pdf");
  await writeFile(labelsOnly, await pdf.save());
  const labelsPage = await browser.newPage();
  await labelsPage.goto(process.env.E2E_URL ?? "http://localhost:5173");
  await (await labelsPage.waitForSelector("input[type=file]"))!.uploadFile(labelsOnly);
  await labelsPage.locator(jump).click();
  await labelsPage.locator('ul[aria-label="Page labels"] button::-p-text(A-3)').click();
  await labelsPage.waitForSelector('img[alt="Page 7"]');

  // A malformed bookmark must leave valid named destinations and page labels available.
  const damaged = await PDFDocument.load(written);
  const outlines = damaged.catalog.lookup(PDFName.of("Outlines"), PDFDict);
  const damagedEntry = outlines.lookup(PDFName.of("First"), PDFDict);
  damagedEntry.set(PDFName.of("Dest"), damaged.context.obj([99, "Fit"]));
  const external = damagedEntry.lookup(PDFName.of("Next"), PDFDict);
  external.delete(PDFName.of("Dest"));
  external.set(
    PDFName.of("A"),
    damaged.context.obj({ S: "URI", URI: PDFString.of("https://example.org/") }),
  );
  const appendix = external.lookup(PDFName.of("Next"), PDFDict);
  damaged.catalog.set(
    PDFName.of("Dests"),
    damaged.context.obj({ Appendix: [damaged.getPages()[7].ref, "Fit"] }),
  );
  appendix.set(PDFName.of("Dest"), PDFName.of("Appendix"));
  const partialDocument = join(evidence, "Partial.pdf");
  await writeFile(partialDocument, await damaged.save());
  const partial = await browser.newPage();
  partial.on("pageerror", (err) => errors.push(String(err)));
  await partial.goto(process.env.E2E_URL ?? "http://localhost:5173");
  await (await partial.waitForSelector("input[type=file]"))!.uploadFile(partialDocument);
  await partial.locator(jump).click();
  const retry = dialog + " button::-p-text(Retry)";
  await partial.waitForSelector(retry);
  await partial.locator(retry).click();
  await partial.waitForFunction(
    (sel) => document.querySelector(sel)?.textContent?.includes("Appendix B"),
    {},
    options,
  );
  await partial.locator(field).fill("Overview");
  await partial.keyboard.press("Enter");
  await partial.waitForSelector(dialog + ' [role="alert"]');
  await partial.locator(field).fill("Appendix B");
  await partial.keyboard.press("Enter");
  await partial.waitForSelector('img[alt="Page 8"]');
  assert.deepEqual(errors, []);
  console.log(
    `PASS ${report.length} page picker layouts, duplicate labels and titles, draft and focus retention, outline revision, pagination and recovery from a broken destination.`,
  );
} finally {
  await closeTestBrowser(browser);
}
