import { useEffect } from "react";
import {
  extractPageTextGeometry,
  recognizePageTextGeometry,
  type LayoutPage,
} from "../utils/layout-extract.ts";
import { orderReading, type SelWord } from "../utils/text-select.ts";
import { docToFile, hasPendingDestructive, type CanvasDoc } from "./doc.ts";
import { useEditorActions, useEditorRead, useToolSlice } from "./EditorContext.tsx";

const TOOL = "select-text";
export interface TextPage {
  bytes: Uint8Array;
  pageIndex: number;
  words: SelWord[];
  touchWords?: SelWord[];
  rotation?: number;
  failed?: boolean;
}

/** Native and recognized words share the same on-canvas coordinates. OCR already
 * reads the rotated visual page, so its word order follows the visible lines. */
function toTextPage(bytes: Uint8Array, pageIndex: number, layout: LayoutPage | null): TextPage {
  if (!layout) return { bytes, pageIndex, words: [], failed: true };
  const rotation = layout.source === "ocr" ? 0 : layout.rotation;
  const readWords = (items: LayoutPage["items"]) =>
    orderReading(
      items
        .filter(
          (item) =>
            item.text.trim() &&
            item.width > 0 &&
            item.height > 0 &&
            item.x < layout.width &&
            item.y < layout.height &&
            item.x + item.width > 0 &&
            item.y + item.height > 0,
        )
        .map((item) => ({
          text: item.text,
          rect: {
            xPct: Math.max(0, item.x) / layout.width,
            yPct: Math.max(0, item.y) / layout.height,
            wPct:
              (Math.min(layout.width, item.x + item.width) - Math.max(0, item.x)) / layout.width,
            hPct:
              (Math.min(layout.height, item.y + item.height) - Math.max(0, item.y)) / layout.height,
          },
        })),
      rotation,
    );
  const words = readWords(layout.items);
  return {
    bytes,
    pageIndex,
    rotation,
    words,
    touchWords:
      layout.source === "ocr" || !layout.selectionWords ? words : readWords(layout.selectionWords),
  };
}

interface RecognizedPages {
  bytes: Uint8Array;
  pages: Map<number, TextPage>;
}

export async function recognizeTextPage(
  doc: CanvasDoc,
  pageIndex: number,
  language: string,
  signal: AbortSignal,
) {
  const layout = await recognizePageTextGeometry(docToFile(doc), pageIndex + 1, language, signal);
  return toTextPage(doc.bytes, pageIndex, layout);
}

export function useVisibleTextPage() {
  const { doc, selectedPage, busyLabel } = useEditorRead();
  const slice = useToolSlice(TOOL);
  const blocked = hasPendingDestructive(doc);
  const recognized = slice.recognized as RecognizedPages | undefined;
  const stored =
    (recognized && recognized.bytes === doc?.bytes
      ? recognized.pages.get(selectedPage)
      : undefined) ?? (slice.page as TextPage | undefined);
  const page =
    !blocked && stored?.bytes === doc?.bytes && stored?.pageIndex === selectedPage
      ? stored
      : undefined;
  return { doc, selectedPage, busy: busyLabel !== null, blocked, page, slice, recognized };
}

export function usePageText(enabled = true) {
  const { doc, selectedPage, blocked, page, slice } = useVisibleTextPage();
  const { patchToolState } = useEditorActions();
  const bytes = doc?.bytes;
  const retry = slice.retry;
  useEffect(() => {
    if (!enabled || !doc || blocked || page) return;
    const controller = new AbortController();
    const previous = slice.page as TextPage | undefined;
    patchToolState(TOOL, {
      selection: undefined,
      ...(previous && previous.bytes !== bytes
        ? { capture: undefined, recognized: undefined, recognition: undefined }
        : {}),
    });
    void extractPageTextGeometry(docToFile(doc), selectedPage + 1, {
      selectionBounds: true,
      signal: controller.signal,
    }).then(
      (layout) => {
        if (controller.signal.aborted) return;
        patchToolState(TOOL, { page: toTextPage(doc.bytes, selectedPage, layout) });
      },
      () => {
        if (!controller.signal.aborted)
          patchToolState(TOOL, {
            page: {
              bytes: doc.bytes,
              pageIndex: selectedPage,
              words: [],
              failed: true,
            } satisfies TextPage,
          });
      },
    );
    return () => controller.abort();
    // Only byte/page changes or an explicit retry invalidate the text geometry.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, bytes, selectedPage, blocked, retry, patchToolState]);

  return page;
}
