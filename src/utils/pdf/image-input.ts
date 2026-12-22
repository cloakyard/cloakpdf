import { decodeImageToPngBytes } from "./raster.ts";

// The worker only receives File objects and returns self-contained raster data.
// A batch is serial, so at most one full-resolution decode is in flight.
async function decodeInWorker(worker: Worker, file: File, signal?: AbortSignal): Promise<Blob> {
  let cancel: (() => void) | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await new Promise<Blob>((resolve, reject) => {
      cancel = () => reject(signal?.reason);
      signal?.addEventListener("abort", cancel, { once: true });
      timer = setTimeout(() => reject(new Error("Image decoding timed out.")), 90_000);
      worker.onmessage = ({ data }: MessageEvent<Blob | null>) => {
        if (data) resolve(data);
        else reject(new Error("Unsupported or damaged image."));
      };
      worker.onerror = worker.onmessageerror = () =>
        reject(new Error("Image decoder unavailable."));
      worker.postMessage(file);
    });
  } finally {
    clearTimeout(timer);
    if (cancel) signal?.removeEventListener("abort", cancel);
    worker.onerror = worker.onmessageerror = worker.onmessage = null;
  }
}

// Don't trust a mobile file picker's MIME type to decide which bytes can
// be embedded directly. Validate these two formats before showing a preview.
async function embeddableImage(file: File, signal?: AbortSignal) {
  const header = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  signal?.throwIfAborted();
  let type: string;
  if (header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff) type = "image/jpeg";
  else if ([137, 80, 78, 71, 13, 10, 26, 10].every((byte, i) => header[i] === byte))
    type = "image/png";
  else return null;
  (await createImageBitmap(file)).close();
  return file.type === type
    ? file
    : new File([file], file.name, { type, lastModified: file.lastModified });
}

/** Supply the same still image for the queue preview, download and editor.
 * Keep JPEG and PNG bytes intact. Load the local codec only for formats that
 * the browser cannot rasterise, and release its WASM heap with the batch. */
export async function* pdfImageFiles(
  files: File[],
  signal?: AbortSignal,
  mode: "import" | "export" = "export",
) {
  let worker: Worker | undefined;
  try {
    for (const file of files) {
      signal?.throwIfAborted();
      // Images prepared at selection time can go straight to pdf-lib.
      if (mode === "export" && ["image/jpeg", "image/jpg", "image/png"].includes(file.type)) {
        yield file;
        continue;
      }
      try {
        const direct = await embeddableImage(file, signal);
        signal?.throwIfAborted();
        if (direct) {
          yield direct;
          continue;
        }
        let png: Blob;
        try {
          png = new Blob([await decodeImageToPngBytes(file, signal)], { type: "image/png" });
        } catch {
          signal?.throwIfAborted();
          worker ??= new Worker(new URL("../../workers/image.worker.ts", import.meta.url), {
            type: "module",
          });
          png = await decodeInWorker(worker, file, signal);
        }
        signal?.throwIfAborted();
        yield new File([png], file.name, { type: png.type, lastModified: file.lastModified });
      } catch (cause) {
        signal?.throwIfAborted();
        throw new Error(
          `Could not read “${file.name}”. Try another copy or export it as JPEG or PNG.`,
          { cause },
        );
      }
    }
  } finally {
    worker?.terminate();
  }
}
