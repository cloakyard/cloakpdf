/**
 * Responsive motion contract for the landing page, editor panels, and modals.
 *
 * Covers fine-pointer desktop, coarse-pointer tablet portrait/landscape,
 * phone portrait at 390px and 320px, and phone landscape. The assertions keep
 * decorative motion paint-only, preserve the mobile editor's 50:50 geometry,
 * avoid touch-only hover residue, and verify the reduced-motion fallback.
 *
 * Run: node --experimental-strip-types tests/e2e/responsive-motion.e2e.ts
 */

import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import type { Browser, Page } from "puppeteer-core";
import { launch } from "puppeteer-core";

const DEV_URL = process.env.E2E_URL ?? "http://localhost:5173";
const CHROME_PATH =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FIXTURE_PATH = resolve(
  import.meta.dirname,
  "../fixtures",
  process.env.E2E_DEMO_FIXTURES === "1" ? "demo" : "",
  "multipage.pdf",
);

type ExpectedLayout = "desktop" | "tablet" | "mobile";

interface ViewportCase {
  name: string;
  width: number;
  height: number;
  touch: boolean;
  layout: ExpectedLayout;
}

const VIEWPORTS: ViewportCase[] = [
  { name: "desktop", width: 1440, height: 900, touch: false, layout: "desktop" },
  { name: "tablet landscape", width: 1024, height: 768, touch: true, layout: "desktop" },
  { name: "tablet portrait", width: 768, height: 1024, touch: true, layout: "tablet" },
  { name: "mobile", width: 390, height: 844, touch: true, layout: "mobile" },
  { name: "small mobile", width: 320, height: 568, touch: true, layout: "mobile" },
  { name: "mobile landscape", width: 844, height: 390, touch: true, layout: "mobile" },
];

function fail(message: string): never {
  throw new Error(message);
}

function closeTo(actual: number, expected: number, tolerance = 0.75): boolean {
  return Math.abs(actual - expected) <= tolerance;
}

/** Puppeteer 25 can occasionally leave Chrome waiting on renderer teardown. */
async function closeBrowser(browser: Browser): Promise<void> {
  const browserProcess = browser.process();
  let closeTimer: ReturnType<typeof setTimeout> | undefined;
  const closed = await Promise.race([
    browser.close().then(() => true),
    new Promise<false>((resolveClose) => {
      closeTimer = setTimeout(() => resolveClose(false), 5_000);
    }),
  ]);
  if (closeTimer) clearTimeout(closeTimer);
  if (closed) return;

  void browser.disconnect();
  browserProcess?.kill("SIGKILL");
}

function matrixScale(transform: string): number {
  if (transform === "none") return 1;
  const match = transform.match(/^matrix\(([^,]+)/);
  return match ? Number(match[1]) : Number.NaN;
}

function isIdentityTransform(transform: string): boolean {
  if (transform === "none") return true;
  const match = transform.match(/^matrix\(([^)]+)\)$/);
  if (!match) return false;
  const values = match[1].split(",").map(Number);
  if (values.length !== 6) return false;
  const [a, b, c, d, tx, ty] = values;
  return (
    closeTo(a, 1, 0.001) &&
    closeTo(b, 0, 0.001) &&
    closeTo(c, 0, 0.001) &&
    closeTo(d, 1, 0.001) &&
    closeTo(tx, 0, 0.01) &&
    closeTo(ty, 0, 0.01)
  );
}

function hasOnlyTransitionDuration(value: string, expected: string): boolean {
  const durations = value.split(",").map((duration) => duration.trim());
  return durations.length > 0 && durations.every((duration) => duration === expected);
}

function attachErrorCapture(page: Page, errors: string[]) {
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(String(error)));
}

async function setViewport(page: Page, viewport: ViewportCase) {
  await page.setViewport({
    width: viewport.width,
    height: viewport.height,
    hasTouch: viewport.touch,
    isMobile: viewport.touch,
    deviceScaleFactor: 1,
  });
}

async function openHome(page: Page) {
  await page.goto(DEV_URL, { waitUntil: "networkidle2" });
  await page.waitForSelector(".pdf-tool-entry", { timeout: 15_000 });
  await new Promise((resolveDelay) => setTimeout(resolveDelay, 500));
}

async function auditHome(page: Page, viewport: ViewportCase) {
  await openHome(page);
  const state = await page.evaluate(() => {
    const status = getComputedStyle(
      document.querySelector('.pdf-entry-status[role="status"]') as Element,
    );
    const card = getComputedStyle(document.querySelector(".pdf-tool-entry") as Element);
    return {
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      hover: window.matchMedia("(hover: hover)").matches,
      coarse: window.matchMedia("(pointer: coarse)").matches,
      cardTransform: card.transform,
      statusAnimation: status.animationName,
      statusIterations: status.animationIterationCount,
      hero: Array.from(document.querySelectorAll(".pdf-hero > *")).map((element) => {
        const style = getComputedStyle(element);
        return { opacity: style.opacity, transform: style.transform };
      }),
    };
  });

  if (state.overflow > 1) fail(`${viewport.name}: home motion caused horizontal overflow.`);
  if (state.hover === viewport.touch || state.coarse !== viewport.touch) {
    fail(`${viewport.name}: pointer media did not match the audit input mode.`);
  }
  if (state.cardTransform !== "none") {
    fail(`${viewport.name}: a resting tool card retained ${state.cardTransform}.`);
  }
  if (state.statusAnimation !== "none") {
    fail(`${viewport.name}: connection status must remain still.`);
  }
  if (
    state.hero.some(({ opacity, transform }) => opacity !== "1" || !isIdentityTransform(transform))
  ) {
    fail(`${viewport.name}: hero did not settle to its stable resting state.`);
  }

  if (!viewport.touch) {
    await page.$eval(".pdf-tool-entry", (element) =>
      element.scrollIntoView({ block: "center", behavior: "auto" }),
    );
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 50));
    const before = await page.$eval(".pdf-tool-entry", (element) =>
      element.getBoundingClientRect().toJSON(),
    );
    await page.hover(".pdf-tool-entry");
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 220));
    const hovered = await page.$eval(".pdf-tool-entry", (element) => {
      const card = getComputedStyle(element);
      const icon = getComputedStyle(element.querySelector("svg:first-child") as Element);
      const arrow = getComputedStyle(element.querySelector("svg:last-child") as Element);
      return {
        rect: element.getBoundingClientRect().toJSON(),
        card: card.transform,
        icon: icon.transform,
        arrow: arrow.transform,
      };
    });
    if (!closeTo(hovered.rect.top, before.top)) {
      fail(`${viewport.name}: tool entry moved on hover; Air navigation rows must stay anchored.`);
    }
    if (hovered.card !== "none" || hovered.icon !== "none" || hovered.arrow !== "none") {
      fail(`${viewport.name}: tool entry retained obsolete decorative motion.`);
    }
  }
  if (!viewport.touch) {
    const rest = await page.$eval(
      ".pdf-file-drop",
      (element) => getComputedStyle(element).backgroundColor,
    );
    await page.hover(".pdf-file-drop");
    await new Promise((done) => setTimeout(done, 200));
    const hover = await page.$eval(
      ".pdf-file-drop",
      (element) => getComputedStyle(element).backgroundColor,
    );
    if (hover === rest) fail(`${viewport.name}: neutral file target feedback did not engage.`);
    await page.$eval(".pdf-file-drop", (element) => {
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(
        new File(["PDF feedback probe"], "probe.pdf", { type: "application/pdf" }),
      );
      element.dispatchEvent(new DragEvent("dragover", { bubbles: true, dataTransfer }));
    });
    await page.waitForSelector(".pdf-file-drop[data-dragging]");
    assert.equal(
      await page.$eval(".pdf-file-drop--hero .air-file-invitation", (el) => el.textContent?.trim()),
      "Release to open",
    );
    await page.$eval(".pdf-file-drop", (el) =>
      el.dispatchEvent(new DragEvent("dragleave", { bubbles: true })),
    );
    await page.waitForFunction(() => !document.querySelector(".pdf-file-drop[data-dragging]"));
  }
}

async function clearDraftStore(page: Page) {
  await page.evaluate(
    () =>
      new Promise<void>((resolveDelete) => {
        const request = indexedDB.deleteDatabase("cloakpdf-editor");
        request.onsuccess = request.onerror = request.onblocked = () => resolveDelete();
      }),
  );
}

async function openEditor(page: Page) {
  await openHome(page);
  await clearDraftStore(page);
  const input = await page.$('input[type="file"]');
  if (!input) fail("Home PDF input was not available.");
  await (input as { uploadFile: (...paths: string[]) => Promise<void> }).uploadFile(FIXTURE_PATH);
  await page.waitForSelector('img[alt="Page 1"]', { timeout: 20_000 });
}

async function panelState(page: Page) {
  return page.evaluate(() => {
    const panel = document.querySelector(
      ".editor-mobile-sheet__body, .editor-properties__body",
    ) as HTMLElement | null;
    const sheet = document.querySelector('[data-testid="mobile-tool-sheet"]') as HTMLElement | null;
    const column = sheet?.parentElement as HTMLElement | null;
    const properties = document.querySelector(".editor-properties") as HTMLElement | null;
    const style = panel ? getComputedStyle(panel) : null;
    return {
      animation: style?.animationName ?? "",
      duration: style?.animationDuration ?? "",
      transitionDuration: style?.transitionDuration ?? "",
      opacity: style?.opacity ?? "",
      transform: style?.transform ?? "none",
      sheetFraction:
        sheet && column
          ? getComputedStyle(column).display === "grid"
            ? sheet.getBoundingClientRect().width / column.getBoundingClientRect().width
            : sheet.getBoundingClientRect().height / column.getBoundingClientRect().height
          : null,
      properties: properties?.getBoundingClientRect().toJSON() ?? null,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    };
  });
}

async function auditEditor(page: Page, viewport: ViewportCase) {
  await openEditor(page);
  const shell = await page.evaluate(() => ({
    rail: Boolean(document.querySelector('nav[aria-label="Editor tools"]')),
    sheet: Boolean(document.querySelector('[data-testid="mobile-tool-sheet"]')),
    properties: Boolean(document.querySelector(".editor-properties")),
  }));
  const shouldUseSheet = viewport.layout === "mobile";
  if (
    shell.sheet !== shouldUseSheet ||
    shell.rail === shouldUseSheet ||
    shell.properties === shouldUseSheet
  ) {
    fail(`${viewport.name}: editor resolved to the wrong responsive shell.`);
  }

  if (shouldUseSheet) {
    await page.click('button[aria-label="All tools"]');
    await page.waitForSelector('button[aria-label="Crop"]');
  }
  const propertiesBefore = shouldUseSheet
    ? null
    : await page.$eval(".editor-properties", (element) => element.getBoundingClientRect().toJSON());
  await page.click('button[aria-label="Crop"]');

  const opening = await panelState(page);
  await new Promise((resolveDelay) => setTimeout(resolveDelay, 300));
  const settled = await panelState(page);
  if (opening.overflow > 1 || settled.overflow > 1) {
    fail(`${viewport.name}: tool-panel motion caused horizontal overflow.`);
  }

  if (
    opening.animation !== "none" ||
    !hasOnlyTransitionDuration(opening.transitionDuration, "0s")
  ) {
    fail(`${viewport.name}: frequent tool changes should be immediate.`);
  }

  // `none` and an identity matrix are both stable resting states.
  const settledScale = matrixScale(settled.transform);
  if (settled.opacity !== "1" || !closeTo(settledScale, 1, 0.001)) {
    fail(`${viewport.name}: tool panel did not settle cleanly: ${JSON.stringify(settled)}.`);
  }

  if (shouldUseSheet) {
    for (const [label, fraction] of [
      ["opening", opening.sheetFraction],
      ["settled", settled.sheetFraction],
    ] as const) {
      if (fraction === null || fraction < 0.49 || fraction > 0.85) {
        fail(`${viewport.name}: ${label} sheet did not preserve a usable preview/control split.`);
      }
    }
  } else if (
    !propertiesBefore ||
    !opening.properties ||
    !settled.properties ||
    !closeTo(opening.properties.width, propertiesBefore.width, 0.01) ||
    !closeTo(opening.properties.height, propertiesBefore.height, 0.01) ||
    !closeTo(settled.properties.width, propertiesBefore.width, 0.01) ||
    !closeTo(settled.properties.height, propertiesBefore.height, 0.01)
  ) {
    fail(`${viewport.name}: properties-panel geometry changed during its animation.`);
  }

  if (!shouldUseSheet) {
    for (const fontSize of [16, 32]) {
      await page.evaluate((size) => {
        document.documentElement.style.fontSize = `${size}px`;
      }, fontSize);
      const action = await page.$eval(
        '[aria-label="Cancel current tool"], .editor-properties [aria-label="Cancel"]',
        (button) => {
          const range = document.createRange();
          range.selectNodeContents(button);
          const text = range.getBoundingClientRect();
          const box = button.getBoundingClientRect();
          const header = button.parentElement!.getBoundingClientRect();
          return {
            lines: button.querySelector("svg")
              ? 1
              : text.height / parseFloat(getComputedStyle(button).lineHeight),
            contained: button.querySelector("svg")
              ? box.width >= 48 && box.height >= 48 && box.right <= header.right
              : text.left >= box.left && text.right <= box.right && box.right <= header.right,
          };
        },
      );
      assert(
        action.lines <= 1.1 && action.contained,
        `${viewport.name}/${fontSize}px: Cancel must remain a readable, unbroken action`,
      );
    }
    await page.evaluate(() => document.documentElement.style.removeProperty("font-size"));
  }

  // Full-width mobile sheets should translate from the bottom edge rather than
  // scale inward and briefly expose side gutters.
  if (viewport.name === "mobile") {
    await page.click('button[aria-label="Cancel"]');
    await page.waitForSelector('button[aria-label="All tools"]');
    await page.click('button[aria-label="Export"]');
    await page.waitForSelector('[data-testid="export-dialog"]');
    const modal = await page.$eval('[data-testid="export-dialog"]', (element) => {
      const rect = element.getBoundingClientRect();
      return {
        transform: getComputedStyle(element).transform,
        left: rect.left,
        right: rect.right,
        width: window.innerWidth,
      };
    });
    if (
      !closeTo(matrixScale(modal.transform), 1, 0.001) ||
      !closeTo(modal.left, 0, 0.75) ||
      !closeTo(modal.right, modal.width, 0.75)
    ) {
      fail("mobile: export sheet scaled away from its anchored viewport edges.");
    }
  }
}

async function auditReducedMotion(page: Page) {
  await page.setViewport({ width: 390, height: 844, hasTouch: true, isMobile: true });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await openHome(page);
  const home = await page.evaluate(() => {
    const status = getComputedStyle(
      document.querySelector('.pdf-entry-status[role="status"]') as Element,
    );
    const artwork = document.querySelector(".pdf-page-stack") as HTMLElement;
    return {
      reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      statusAnimation: status.animationName,
      artworkState: artwork.dataset.artState,
      artworkAnimations: artwork.getAnimations({ subtree: true }).length,
    };
  });
  if (
    !home.reduced ||
    home.statusAnimation !== "none" ||
    home.artworkState !== "reduced" ||
    home.artworkAnimations !== 0
  ) {
    fail("Reduced-motion home retained decorative animation.");
  }

  await clearDraftStore(page);
  const input = await page.$('input[type="file"]');
  if (!input) fail("Reduced-motion PDF input was not available.");
  await (input as { uploadFile: (...paths: string[]) => Promise<void> }).uploadFile(FIXTURE_PATH);
  await page.waitForSelector('img[alt="Page 1"]', { timeout: 20_000 });
  await page.click('button[aria-label="All tools"]');
  await page.click('button[aria-label="Crop"]');
  await new Promise((resolveDelay) => setTimeout(resolveDelay, 120));
  const panel = await panelState(page);
  if (
    panel.animation !== "none" ||
    !hasOnlyTransitionDuration(panel.transitionDuration, "0s") ||
    panel.transform !== "none" ||
    panel.opacity !== "1"
  ) {
    fail("Reduced-motion mobile controls should remain immediate.");
  }
}

async function main() {
  if (!existsSync(CHROME_PATH)) fail(`Chrome not found at ${CHROME_PATH}.`);
  if (!existsSync(FIXTURE_PATH)) fail(`Fixture not found at ${FIXTURE_PATH}.`);

  const browser = await launch({ executablePath: CHROME_PATH, headless: true });
  const errors: string[] = [];
  try {
    for (const viewport of VIEWPORTS) {
      const page = await browser.newPage();
      attachErrorCapture(page, errors);
      await setViewport(page, viewport);
      await auditHome(page, viewport);
      await page.close();
      console.log(`  ✓ ${viewport.name} landing motion`);
    }

    for (const viewport of VIEWPORTS) {
      const page = await browser.newPage();
      attachErrorCapture(page, errors);
      await setViewport(page, viewport);
      await auditEditor(page, viewport);
      await page.close();
      console.log(`  ✓ ${viewport.name} editor motion`);
    }

    const reducedPage = await browser.newPage();
    attachErrorCapture(reducedPage, errors);
    await auditReducedMotion(reducedPage);
    await reducedPage.close();
    console.log("  ✓ reduced-motion profile");

    if (errors.length > 0) fail(`Runtime errors:\n${errors.join("\n")}`);
    console.log(
      "✓ Responsive motion audit passed — desktop, tablet portrait/landscape, mobile portrait/landscape, 320px, modal anchoring, and reduced motion.",
    );
  } finally {
    await closeBrowser(browser);
  }
}

await main();
