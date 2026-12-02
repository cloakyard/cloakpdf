import type { Browser } from "puppeteer-core";

/** Chrome's updater may retain the launcher's output pipes after Chrome exits. */
export async function closeTestBrowser(browser: Browser) {
  const chrome = browser.process();
  try {
    await browser.close();
  } finally {
    chrome?.stdout?.destroy();
    chrome?.stderr?.destroy();
  }
}
