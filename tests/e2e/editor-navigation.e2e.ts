/** Air editor navigation: real document, responsive chrome, state and keyboard ownership. */
import { closeTestBrowser } from "./helpers/close-browser.ts";
import { createEvidenceDirectory } from "./helpers/evidence-directory.ts";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { PDFDocument, StandardFonts } from "@pdfme/pdf-lib";
import { launch } from "puppeteer-core";
import { EDITOR_TOOLS } from "../../src/editor/tools.ts";

const output = createEvidenceDirectory("cloakpdf-air-navigation");
await mkdir(output, { recursive: true });
const pdf = await PDFDocument.create();
const font = await pdf.embedFont(StandardFonts.Helvetica);
for (let i = 1; i <= 3; i++) {
  const p = pdf.addPage([595, 842]);
  p.drawText(`A little room to think. Page ${i}`, { x: 48, y: 740, size: 20, font });
  p.drawText("A synthetic document for the Air editor study.", { x: 48, y: 700, size: 12, font });
}
const fixture = resolve(output, "Air workspace study.pdf");
await writeFile(fixture, await pdf.save());
const browser = await launch({
  executablePath:
    process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const page = await browser.newPage();
await page.setBypassServiceWorker(true);
const errors: string[] = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
const rows: unknown[] = [];
try {
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(process.env.E2E_URL ?? "http://localhost:5173", { waitUntil: "networkidle2" });
  await (await page.$('input[type="file"]'))!.uploadFile(fixture);
  await page.waitForSelector('img[alt="Page 1"]');
  // View changes preserve page and zoom; same-mode tool switches keep the actual page node.
  await page.click('button[aria-label="Next page"]');
  await page.click('button[aria-label="Zoom in"]');
  await page.waitForSelector('img[alt="Page 2"]');
  await page.evaluate(() => {
    document
      .querySelector('img[alt="Page 2"]')!
      .setAttribute("data-persistence-proof", "same-page");
  });
  await page.click('button[aria-label="Annotate"]');
  await page.click('button[aria-label="Signature"]');
  assert.ok(await page.$('[data-persistence-proof="same-page"]'));
  assert.match(await page.$eval(".editor-topbar", (n) => n.textContent!), /120%/);
  await page.click('button[aria-label="Signature"]');
  await page.click('button[aria-label="Fit to screen"]');
  await page.click('button[aria-label="2-column grid"]');
  await page.click('button[aria-label="Single page"]');
  await page.waitForSelector('img[alt="Page 2"]');
  for (let repeat = 0; repeat < 2; repeat++) {
    await page.click('[aria-label="Search tools"]');
    await page.waitForSelector("#command-palette-query");
    await page.type("#command-palette-query", "page numbers");
    await page.keyboard.press("Enter");
    await page.waitForFunction(
      () =>
        document.activeElement?.matches(".editor-properties h2") &&
        document.activeElement.textContent === "Page numbers",
    );
    await page.keyboard.press("Tab");
    assert.ok(await page.evaluate(() => !!document.activeElement?.closest(".editor-properties")));
  }
  await page.click('[aria-label="Page numbers"]');
  const cdp = await page.createCDPSession();
  const sizes = [
    [320, 568],
    [375, 812],
    [390, 844],
    [430, 932],
    [844, 390],
    [767, 1024],
    [768, 1024],
    [769, 1024],
    [1023, 768],
    [1024, 768],
    [1025, 768],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
    [844, 499],
    [844, 500],
    [844, 501],
  ];
  for (const theme of ["light", "dark"] as const) {
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: theme }]);
    for (const [width, height] of sizes) {
      await page.setViewport({ width, height });
      await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: width <= 1024 });
      for (const root of [16, 32]) {
        await page.evaluate((size) => {
          document.documentElement.style.fontSize = `${size}px`;
        }, root);
        const mobile = width < 768 || (width < 1024 && height < 500);
        await page.waitForSelector(
          mobile ? '[data-testid="mobile-tool-sheet"]' : ".editor-toolrail",
        );
        await page.waitForFunction(
          (layout) =>
            document.querySelector(".editor-topbar")?.getAttribute("data-layout") === layout,
          {},
          mobile ? "mobile" : width < 1024 ? "tablet" : "desktop",
        );
        const home = await page.$eval(
          '.editor-topbar__identity button[aria-label="Back to home"]',
          (button) => {
            const mark = button
              .querySelector<HTMLImageElement>(".air-page-mark")!
              .getBoundingClientRect();
            const target = button.getBoundingClientRect();
            return {
              mark: [mark.width, mark.height],
              fits:
                mark.left >= target.left &&
                mark.right <= target.right &&
                mark.top >= target.top &&
                mark.bottom <= target.bottom,
              usable: target.width >= 44 && target.height >= 44,
            };
          },
        );
        assert.deepEqual(home, { mark: [36, 36], fits: true, usable: true });
        const trigger = await page.$eval('button[aria-label="Export"]', (button) => {
          const icon = button.querySelector("svg")!.getBoundingClientRect();
          const rect = button.getBoundingClientRect();
          return {
            label: button.innerText.trim(),
            quiet: button.classList.contains("air-button--quiet"),
            primary: button.classList.contains("air-button--primary"),
            iconWidth: icon.width,
            iconHeight: icon.height,
            width: rect.width,
            height: rect.height,
            centered:
              Math.abs(rect.x + rect.width / 2 - icon.x - icon.width / 2) < 1 &&
              Math.abs(rect.y + rect.height / 2 - icon.y - icon.height / 2) < 1,
          };
        });
        assert.deepEqual([trigger.iconWidth, trigger.iconHeight], [18, 18]);
        assert.equal(trigger.label, width < 1024 ? "" : "Export");
        assert.equal(trigger.quiet, width < 1024);
        assert.equal(trigger.primary, width >= 1024);
        if (width < 1024) {
          assert.deepEqual([trigger.width, trigger.height], [44, 44]);
          assert.ok(trigger.centered);
        }
        const states = mobile ? ["closed", "picker", "tool"] : ["rail"];
        if (width < 1024) states.push("document");
        let restingPage: number[] | undefined;
        for (const state of states) {
          if (state === "picker") {
            // First-install production cache feedback can cover the bottom dock.
            const notice = await page.$(
              '.air-update-panel button[aria-label="Dismiss offline status"], .air-update > .air-update-panel > .air-dismiss',
            );
            if (notice) {
              await notice.click();
              await page.waitForSelector(".air-update-panel", { hidden: true });
            }
            await page.locator('[aria-label="All tools"]').click();
            await page.waitForSelector('[aria-label="Close tools"]');
          }
          if (state === "tool") {
            await page.click('.editor-mobile-tool-list [aria-label="Signature"]');
            await page.waitForSelector('[aria-label="Back to tools"]');
          }
          if (state === "document") {
            await page.click('button[aria-label="More actions"]');
            await page.waitForSelector('[aria-labelledby="editor-actions-title"]');
          }
          const result = await page.evaluate(async () => {
            await new Promise(requestAnimationFrame);
            // Measure the settled layout, after the retained sheet entrance.
            await Promise.all(
              document.getAnimations().map((animation) => animation.finished.catch(() => {})),
            );
            const selectors = [
              ".editor-topbar",
              ".editor-toolrail",
              ".editor-mobile-dock",
              ".editor-mobile-sheet__header",
              ".editor-mobile-sheet__body",
              '[aria-labelledby="editor-actions-title"]',
            ];
            const regions = selectors
              .flatMap((s) => [...document.querySelectorAll<HTMLElement>(s)])
              .filter((n) => n.getClientRects().length);
            const min = matchMedia("(pointer: coarse)").matches ? 44 : 40;
            const rect = (n: HTMLElement) => {
              const r = n.getBoundingClientRect();
              return [r.x, r.y, r.width, r.height];
            };
            return {
              layout: document.querySelector(".editor-topbar")!.getAttribute("data-layout"),
              headerHeight: document.querySelector(".editor-topbar")!.getBoundingClientRect()
                .height,
              overflow: regions
                .filter((n) => n.scrollWidth > n.clientWidth + 1)
                .map((n) => n.className),
              clipped: regions
                .filter((n) => {
                  const r = n.getBoundingClientRect();
                  return (
                    r.x < -1 || r.right > innerWidth + 1 || r.y < -1 || r.bottom > innerHeight + 1
                  );
                })
                .map((n) => [n.className, rect(n)]),
              undersized: regions
                .flatMap((n) => [...n.querySelectorAll<HTMLElement>("button")])
                .filter(
                  (n) => n.getClientRects().length && n.getBoundingClientRect().height < min - 0.5,
                )
                .map((n) => n.getAttribute("aria-label") ?? n.textContent),
              pageRect: document.querySelector(".editor-paper")?.getBoundingClientRect().toJSON(),
              sheetHeight: document.querySelector(".editor-mobile-sheet")?.getBoundingClientRect()
                .height,
              workHeight: document.querySelector(".editor-working-area")!.getBoundingClientRect()
                .height,
              bodyHeight:
                document.querySelector(".editor-mobile-sheet__body")?.getBoundingClientRect()
                  .height ?? null,
            };
          });
          rows.push({ theme, width, height, root, state, ...result });
          assert.equal(result.layout, mobile ? "mobile" : width < 1024 ? "tablet" : "desktop");
          assert.deepEqual(result.overflow, [], JSON.stringify(rows.at(-1)));
          assert.deepEqual(result.clipped, [], JSON.stringify(rows.at(-1)));
          assert.deepEqual(result.undersized, [], JSON.stringify(rows.at(-1)));
          if (root === 16)
            assert.equal(result.headerHeight, 64, "Toolbar stays in one 64px row at every width");
          if (mobile && result.pageRect) {
            const { x, y, width: pageWidth, height: pageHeight } = result.pageRect;
            const bounds = [x, y, pageWidth, pageHeight];
            if (state === "closed") restingPage = bounds;
            const sideBySide = width >= 536 && height < 500 && width > height;
            if (state === "picker" && !sideBySide) {
              assert.ok(
                restingPage && bounds.every((value, i) => Math.abs(value - restingPage![i]) <= 1),
                JSON.stringify(rows.at(-1)),
              );
              assert.ok(
                result.sheetHeight! <= result.workHeight * 0.6 + 1,
                "The catalog leaves part of the page visible",
              );
            }
          }
          if (state === "tool") assert.ok(result.bodyHeight! >= 44, JSON.stringify(rows.at(-1)));
          if (root === 16 && [390, 768, 1280, 1440].includes(width) && state !== "closed")
            await page.screenshot({ path: resolve(output, `${state}-${width}-${theme}.png`) });
          if (state === "document") {
            await page.keyboard.press("Escape");
            await page.waitForSelector('[aria-labelledby="editor-actions-title"]', {
              hidden: true,
            });
          }
          if (state === "tool") await page.click('[aria-label="Back to tools"]');
        }
        if (mobile) {
          await page.click('[aria-label="Close tools"]');
          await page.waitForSelector('[aria-label="All tools"]');
        }
      }
    }
  }
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "16px";
  });
  await page.setViewport({ width: 390, height: 844 });
  await page.waitForSelector('[aria-label="All tools"]');
  const dock = ".editor-mobile-dock";
  assert.deepEqual(
    await page.$$eval(dock + " button", (buttons) => buttons.map((b) => b.textContent)),
    ["Annotate", "Sign", "Fill form", "All tools"],
  );
  const paperRect = () =>
    page.$eval(".editor-paper", (el) => {
      const { x, y, width, height } = el.getBoundingClientRect();
      return [x, y, width, height];
    });
  const beforeCatalog = await paperRect();
  await page.focus(dock + ' [data-entry="annotate-pdf"]');
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.evaluate(() => document.activeElement?.textContent), "Sign");
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await page.waitForSelector("#mobile-editor-tool-search");
  assert.deepEqual(
    await paperRect(),
    beforeCatalog,
    "Browsing tools preserves the reading position and scale",
  );
  assert.equal(
    await page.$$eval(".editor-mobile-tool-list button", (buttons) => buttons.length),
    EDITOR_TOOLS.length,
  );
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.activeElement?.getAttribute("data-entry") === "all");
  for (const [id, name] of [
    ["annotate-pdf", "Annotate"],
    ["signature", "Signature"],
    ["fill-pdf-form", "Fill form"],
  ]) {
    await page.locator(dock + ' [data-entry="' + id + '"]').click();
    await page.waitForFunction(
      (name) => document.querySelector(".editor-mobile-sheet__header h2")?.textContent === name,
      {},
      name,
    );
    await page
      .locator('.editor-mobile-sheet__header button:is([aria-label="Cancel"],[aria-label="Close"])')
      .click();
    await page.waitForFunction(
      (id) => document.activeElement?.getAttribute("data-entry") === id,
      {},
      id,
    );
  }
  await page.locator('::-p-aria([name="Export"][role="button"])').click();
  await page.waitForSelector('[data-testid="export-dialog"]');
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.activeElement?.getAttribute("aria-label") === "Export");
  await page.click('button[aria-label="More actions"]');
  await page.waitForSelector('[aria-labelledby="editor-actions-title"]');
  assert.equal(
    await page.$eval(".air-editor-menu__context", (n) => n.textContent),
    "Air workspace study.pdf",
  );
  assert.equal(
    await page.$eval('[aria-labelledby="editor-actions-title"]', (n) =>
      n.getAttribute("aria-modal"),
    ),
    "true",
  );
  await page.locator('.air-editor-menu [aria-label="Zoom in"]').click();
  assert.match(await page.$eval(".air-editor-menu__zoom", (n) => n.textContent!), /120%/);
  await page.locator(".air-editor-menu button::-p-text(Fit)").click();
  assert.match(await page.$eval(".air-editor-menu__zoom", (n) => n.textContent!), /100%/);
  await page.keyboard.down("Control");
  await page.keyboard.press("k");
  await page.keyboard.up("Control");
  assert.equal(await page.$("#command-palette-query"), null, "Actions owns modal shortcuts");
  await page.keyboard.press("Escape");
  await page.waitForSelector('[aria-labelledby="editor-actions-title"]', { hidden: true });
  assert.equal(
    await page.evaluate(() => document.activeElement?.getAttribute("aria-label")),
    "More actions",
  );
  await page.click('[aria-label="Next page"]');
  await page.click('[aria-label="All tools"]');
  for (const [query, action, panel] of [
    ["copy a table", "Capture a table", '[aria-label="Table capture"]'],
    ["link to detail", "Link to a detail", ".pdf-detail-link"],
  ]) {
    await page.type("#mobile-editor-tool-search", query);
    assert.equal(
      await page.$eval(".editor-mobile-tool-list button", (row) => row.ariaLabel),
      action,
    );
    await page.keyboard.press("Enter");
    await page.waitForSelector(panel);
    await page.click('[aria-label="Back to tools"]');
    await page.waitForFunction(
      (name) => document.activeElement?.getAttribute("aria-label") === name,
      {},
      action,
    );
    await page.click('[aria-label="Clear editor tool search"]');
  }
  await page.type("#mobile-editor-tool-search", "qzx no such tool");
  assert.equal(await page.$eval(".editor-mobile-empty > p", (n) => n.textContent), "No tool found");
  await page.click('[aria-label="Clear editor tool search"]');
  assert.equal(await page.evaluate(() => document.activeElement?.id), "mobile-editor-tool-search");
  await page.type("#mobile-editor-tool-search", "page numbers");
  assert.equal(
    await page.$eval(".editor-mobile-tool-list button", (node) => node.getAttribute("aria-label")),
    "Page numbers",
  );
  await page.keyboard.press("Tab"); // clear control
  await page.keyboard.press("Tab"); // matching tool
  await page.keyboard.press("Enter");
  await page.waitForSelector(
    '.editor-mobile-sheet .air-editor-actions :is([aria-label="Apply"], [aria-label="Close"])',
  );
  assert.equal(await page.evaluate(() => document.activeElement?.tagName), "H2");
  assert.equal(await page.$('[aria-label="Expand controls"]'), null);
  const startLabel = page.locator("#number-startNumber");
  await startLabel.fill("17");
  // Jumping pages is an explicit view change and preserves the open tool draft.
  const jump = 'button[aria-label="Go to page"]';
  const destination = '.pdf-page-jump-dialog input[name="page"]';
  await page.click(jump);
  await page.waitForFunction(
    (selector) => document.activeElement?.matches(selector),
    {},
    destination,
  );
  for (const value of ["", "4", "1.5"]) {
    await page.locator(destination).fill(value);
    await page.keyboard.press("Enter");
    await page.waitForSelector('.pdf-page-jump-dialog [role="alert"]');
    assert.equal(
      await page.$eval(destination, (node) => node.getAttribute("aria-invalid")),
      "true",
    );
    assert.equal(await page.$eval(destination, (node) => (node as HTMLInputElement).value), value);
  }
  await page.locator(destination).fill("1");
  await page.keyboard.press("Enter");
  await page.waitForSelector('img[alt="Page 1"]');
  await page.waitForFunction((selector) => document.activeElement?.matches(selector), {}, jump);
  await page.click(jump);
  await page.locator(destination).fill("3");
  await page.keyboard.press("Escape");
  await page.waitForSelector(".pdf-page-jump-dialog", { hidden: true });
  assert.ok(await page.$('img[alt="Page 1"]'));
  await page.click(jump);
  await page.type(destination, "3");
  await page.locator('.pdf-page-jump-dialog button[type="submit"]').click();
  await page.waitForSelector('img[alt="Page 3"]');
  await page.waitForSelector(".pdf-page-jump-dialog", { hidden: true });
  assert.equal(
    await page.$eval("#number-startNumber", (node) => (node as HTMLInputElement).value),
    "17",
  );
  await page.click('[aria-label="Back to tools"]');
  assert.equal(
    await page.evaluate(() => document.activeElement?.getAttribute("aria-label")),
    "Page numbers",
  );
  await page.keyboard.press("Enter");
  assert.equal(
    await page.$eval("#number-startNumber", (node) => (node as HTMLInputElement).value),
    "17",
  );
  await page.click('[aria-label="Cancel"]');
  assert.equal(
    await page.evaluate(() => document.activeElement?.getAttribute("aria-label")),
    "All tools",
  );
  // A keyboard-sized viewport keeps search pinned and its first match tappable.
  await page.setViewport({ width: 390, height: 360 });
  await page.locator('[aria-label="All tools"]').click();
  await page.focus("#mobile-editor-tool-search");
  const searchTop = await page.$eval(
    "#mobile-editor-tool-search",
    (node) => node.getBoundingClientRect().top,
  );
  await page.$eval("#mobile-editor-tool-body", (node) => node.scrollTo(0, node.scrollHeight));
  assert.equal(
    await page.$eval("#mobile-editor-tool-search", (node) => node.getBoundingClientRect().top),
    searchTop,
  );
  await page.type("#mobile-editor-tool-search", "page");
  assert.equal(
    await page.$eval(
      ".editor-mobile-tool-list button",
      (row) =>
        row.getAttribute("aria-label") === "Page numbers" &&
        row.getBoundingClientRect().top >=
          document.querySelector("#mobile-editor-tool-body")!.getBoundingClientRect().top,
    ),
    true,
    "Editing the pinned search brings the best of multiple matches into view",
  );
  await page.click('[aria-label="Clear editor tool search"]');
  // Real Chromium IME input updates the field; candidate confirmation stays in search.
  await cdp.send("Input.imeSetComposition", {
    text: "Signature",
    selectionStart: 9,
    selectionEnd: 9,
  });
  assert.equal(
    await page.$$eval(".editor-mobile-tool-list button", (nodes) => nodes.length),
    EDITOR_TOOLS.length,
  );
  await page.$eval("#mobile-editor-tool-search", (node) => {
    node.closest("form")!.requestSubmit();
  });
  assert.ok(await page.$("#mobile-editor-tool-search"));
  await cdp.send("Input.insertText", { text: "Signature" });
  await page.waitForFunction(
    () => document.querySelectorAll(".editor-mobile-tool-list button").length === 1,
  );
  const tappable = await page.$eval(".editor-mobile-tool-list button", (row) => {
    const box = row.getBoundingClientRect();
    return row.contains(
      document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2),
    );
  });
  assert.ok(tappable, "The matching tool is accessible above the keyboard");
  await page.keyboard.press("Enter");
  await page.waitForFunction(
    () => document.querySelector(".editor-mobile-sheet__header h2")?.textContent === "Signature",
  );
  await page.locator('[aria-label="Back to tools"]').click();
  assert.equal(
    await page.$eval("#mobile-editor-tool-search", (node) => (node as HTMLInputElement).value),
    "Signature",
  );
  await page.locator('[aria-label="Close tools"]').click();
  // Exercise real commit/undo and keep document shortcuts out of Export's modal.
  await page.setViewport({ width: 1440, height: 900 });
  await page.waitForSelector(".editor-toolrail");
  await page.click('[aria-label="Page numbers"]');
  await page.waitForSelector(".editor-properties");
  const apply = await page.$("button::-p-text(Add page numbers)");
  assert.ok(apply, "Page numbers apply action");
  await apply.click();
  await page.waitForFunction(
    () => document.querySelector('[aria-label="Undo"]')?.getAttribute("aria-disabled") === "false",
  );
  await page.click('[aria-label="Export"]');
  await page.waitForSelector('[role="dialog"]');
  await page.focus('[aria-label="Close export"]');
  await page.keyboard.down("Control");
  await page.keyboard.press("z");
  await page.keyboard.up("Control");
  assert.equal(
    await page.$eval('[aria-label="Undo"]', (n) => n.getAttribute("aria-disabled") === "true"),
    false,
  );
  await page.keyboard.press("Escape");
  await page.waitForSelector('[role="dialog"]', { hidden: true });
  await page.keyboard.down("Control");
  await page.keyboard.press("z");
  await page.keyboard.up("Control");
  await page.waitForFunction(
    () => document.querySelector('[aria-label="Redo"]')?.getAttribute("aria-disabled") === "false",
  );
  // History boundaries retain the initiating control on desktop/tablet/phone.
  // Semantic disabling must guard pointer and keyboard activation, not just look dim.
  for (const width of [1440, 768, 390]) {
    if (await page.$('[aria-label="Undo"]')) await page.focus('[aria-label="Undo"]');
    await page.setViewport({ width, height: 900 });
    await page.waitForFunction(
      (layout) => document.querySelector(".editor-topbar")?.getAttribute("data-layout") === layout,
      {},
      width < 768 ? "mobile" : width < 1024 ? "tablet" : "desktop",
    );
    await page.evaluate(async () => {
      await new Promise(requestAnimationFrame);
      await new Promise(requestAnimationFrame);
    });
    assert.equal(
      await page.evaluate(() => document.activeElement?.getAttribute("aria-label")),
      width < 1024 ? "More actions" : "Undo",
    );
    if (width < 1024) {
      await page.click('[aria-label="More actions"]');
      await page.waitForSelector('[aria-labelledby="editor-actions-title"]');
      await page.evaluate(async () => {
        await Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {})));
      });
    }
    for (const [label, opposite] of [
      ["Redo", "Undo"],
      ["Undo", "Redo"],
    ]) {
      const selector = `button[aria-label="${label}"]`;
      await page.focus(selector);
      await page.keyboard.press("Enter");
      await page.waitForFunction(
        (sel) => document.querySelector(sel)?.getAttribute("aria-disabled") === "true",
        {},
        selector,
      );
      assert.equal(
        await page.evaluate(() => document.activeElement?.getAttribute("aria-label")),
        label,
      );
      const before = await page.$eval('img[alt="Page 3"]', (n) => n.getAttribute("src"));
      await page.keyboard.press("Space");
      await page.locator(selector).click();
      assert.equal(await page.$eval('img[alt="Page 3"]', (n) => n.getAttribute("src")), before);
      assert.equal(
        await page.$eval(`[aria-label="${opposite}"]`, (n) => n.getAttribute("aria-disabled")),
        "false",
      );
      assert.equal(
        await page.$eval(
          selector,
          (n) =>
            getComputedStyle(n).opacity ===
            (n.matches(".air-icon-button:focus-visible") ? "1" : "0.5"),
        ),
        true,
      );
      assert.equal(
        await page.$eval(selector, (n) => getComputedStyle(n).backgroundColor),
        "rgba(0, 0, 0, 0)",
      );
      await page.mouse.down();
      assert.equal(await page.$eval(selector, (n) => getComputedStyle(n).transform), "none");
      await page.mouse.up();
    }
    if (width < 1024) {
      await page.keyboard.press("Escape");
      await page.waitForSelector('[aria-labelledby="editor-actions-title"]', { hidden: true });
    }
  }
  await page.setViewport({ width: 1440, height: 900 });
  await page.waitForSelector('.editor-topbar[data-layout="desktop"]');
  await page.locator('[aria-label="Redo"]').click();
  await page.focus('[aria-label="Reset to original"]');
  await page.keyboard.press("Enter");
  await page.waitForFunction(
    () => document.querySelector('[aria-label="Undo"]')?.getAttribute("aria-disabled") === "true",
  );
  assert.equal(
    await page.evaluate(() => document.activeElement?.getAttribute("aria-label")),
    "Reset to original",
  );
  for (const key of ["Enter", "Space"] as const) await page.keyboard.press(key);
  assert.equal(
    await page.$eval('[aria-label="Redo"]', (n) => n.getAttribute("aria-disabled")),
    "true",
  );
  await page.focus('[aria-label="Undo"]');
  await page.keyboard.press("Tab");
  await page.keyboard.down("Shift");
  await page.keyboard.press("Tab");
  await page.keyboard.up("Shift");
  assert.deepEqual(
    await page.$eval('[aria-label="Undo"]', (n) => ({
      visible: n.matches(":focus-visible"),
      opacity: getComputedStyle(n).opacity,
      outline: getComputedStyle(n).outlineStyle,
    })),
    { visible: true, opacity: "1", outline: "solid" },
  );
  // Reduced motion and high contrast still expose active selection and focus.
  await cdp.send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-reduced-motion", value: "reduce" },
      { name: "forced-colors", value: "active" },
    ],
  });
  await page.click('[aria-label="Annotate"]');
  assert.equal(
    await page.$eval(
      '.editor-toolrail [aria-pressed="true"]',
      (n) => getComputedStyle(n).outlineStyle,
    ),
    "solid",
  );
  await cdp.send("Emulation.setEmulatedMedia", { features: [] });
  // Every registered tool must remain reachable from the shared command surface
  // on desktop, laptop, tablet and phone. Switching tools preserves source pages.
  const registryRows: unknown[] = [];
  const sourcePreview = await page.$eval('img[alt="Page 3"]', (n) => n.getAttribute("src"));
  for (const [width, height] of [
    [1440, 900],
    [1280, 720],
    [768, 1024],
    [390, 844],
  ]) {
    await page.setViewport({ width, height });
    for (const theme of ["light", "dark"] as const) {
      await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: theme }]);
      for (const tool of EDITOR_TOOLS) {
        await page.keyboard.down("Control");
        await page.keyboard.press("k");
        await page.keyboard.up("Control");
        await page.waitForSelector("#command-palette-query");
        await page.type("#command-palette-query", tool.name);
        assert.equal(
          await page.evaluate((name) => {
            const label = [...document.querySelectorAll(".pdf-command-option__label")].find(
              (node) => node.textContent === name,
            );
            const option = label?.closest<HTMLElement>("[role=option]");
            option?.click();
            return !!option;
          }, tool.name),
          true,
          `${tool.id} is searchable`,
        );
        await page.waitForFunction(
          (name) =>
            document.activeElement?.tagName === "H2" && document.activeElement.textContent === name,
          {},
          tool.name,
        );
        await page.waitForSelector("#command-palette-query", { hidden: true });
        assert.equal(
          await page.$eval('img[alt="Page 3"]', (n) => n.getAttribute("src")),
          sourcePreview,
        );
        const overflow = await page.$eval(
          'main[aria-label="PDF editor"]',
          (n) => n.scrollWidth > n.clientWidth + 1,
        );
        assert.equal(overflow, false, `${tool.id} ${width} ${theme} fits`);
        if (width < 1024) {
          await page.locator('[aria-label="More actions"]').click();
          await page.waitForSelector('[aria-labelledby="editor-actions-title"]');
        }
        assert.equal(
          await page.$eval('[aria-label="Undo"]', (n) => n.getAttribute("aria-disabled")),
          "true",
          "tool selection does not mutate the document",
        );
        if (width < 1024) {
          await page.keyboard.press("Escape");
          await page.waitForSelector('[aria-labelledby="editor-actions-title"]', { hidden: true });
        }
        registryRows.push({ tool: tool.id, width, height, theme });
      }
      await page.screenshot({ path: resolve(output, `registry-${width}-${theme}.png`) });
    }
  }
  await writeFile(
    resolve(output, "registry-routes.json"),
    JSON.stringify(registryRows, null, 2) + "\n",
  );
  console.log(
    `PASS: ${registryRows.length} registered tool selections preserve pages, focus and history.`,
  );
  await page.setViewport({ width: 1440, height: 900 });
  await page.waitForSelector('[aria-label="Back to home"]', { visible: true });
  await page.click('[aria-label="Back to home"]');
  const longName =
    "Air workspace study with a very long filename for a multilingual annual report and supporting documents 2026.pdf";
  const longFile = resolve(output, longName);
  await writeFile(longFile, await pdf.save());
  await page.waitForSelector('input[type="file"]');
  await (await page.$('input[type="file"]'))!.uploadFile(longFile);
  await page.waitForFunction(
    (name) => document.querySelector(".editor-topbar__file > span")?.getAttribute("title") === name,
    {},
    longName,
  );
  for (const width of [320, 768, 1280, 1440]) {
    await page.setViewport({ width, height: 900 });
    await page.waitForFunction(
      (layout) => document.querySelector(".editor-topbar")?.getAttribute("data-layout") === layout,
      {},
      width < 768 ? "mobile" : width < 1024 ? "tablet" : "desktop",
    );
    assert.equal(
      await page.$eval(".editor-topbar", (n) => n.scrollWidth <= n.clientWidth + 1),
      true,
    );
    if (width >= 1024)
      assert.equal(await page.$eval(".editor-topbar__file > span", (n) => n.textContent), longName);

    if (width < 1024) {
      await page.click('button[aria-label="More actions"]');
      await page.waitForSelector('[aria-labelledby="editor-actions-title"]');
      assert.equal(
        await page.$eval(".air-editor-menu", (n) => n.scrollWidth <= n.clientWidth + 1),
        true,
      );
      await page.keyboard.press("Escape");
      await page.waitForSelector('[aria-labelledby="editor-actions-title"]', { hidden: true });
    }
  }
  assert.deepEqual(errors, []);
  await writeFile(resolve(output, "geometry.json"), JSON.stringify(rows, null, 2) + "\n");
  console.log(
    `PASS: ${rows.length} navigation layouts; page/zoom persistence, view modes, mobile search and focus, tool switching, touch zoom, real apply/undo, modal shortcut ownership, reduced motion and forced colours.`,
  );
} catch (error) {
  await page.screenshot({ path: resolve(output, "failure.png") });
  console.error(
    await page.evaluate(() => ({
      text: document.body.innerText.slice(-1500),
      active: document.activeElement?.tagName,
      sheet: document.querySelector(".editor-mobile-sheet")?.outerHTML.slice(0, 1300),
    })),
  );
  throw error;
} finally {
  await closeTestBrowser(browser);
}
