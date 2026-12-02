import workerUrl from "tesseract.js/dist/worker.min.js?url";

/** A same-origin worker needs no Blob launcher. Job failures reach the caller's promise. */
export async function createOcrWorker(language: string, signal?: AbortSignal) {
  signal?.throwIfAborted();
  const { createWorker } = await import("tesseract.js");
  return createWorker(language, undefined, {
    signal,
    workerPath: workerUrl,
    workerBlobURL: false,
    // Tesseract also throws job errors from its message handler unless a handler is supplied.
    errorHandler: () => {},
  });
}
