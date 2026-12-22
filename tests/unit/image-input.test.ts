import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { IMAGE_ACCEPT, isImageFile } from "../../src/utils/image-formats.ts";
import { pdfImageFiles } from "../../src/utils/pdf/image-input.ts";

afterEach(() => vi.unstubAllGlobals());

describe("image selection", () => {
  it("recognizes native image MIME types and camera, raster and vector extensions without MIME types", () => {
    for (const ext of [
      "HEIF",
      "HEIC",
      "hif",
      "Jfif",
      "apng",
      "webp",
      "avif",
      "gif",
      "bmp",
      "tif",
      "TIFF",
      "svg",
      "jxl",
      "psd",
      "dng",
    ]) {
      expect(isImageFile(new File(["x"], "a." + ext))).toBe(true);
      expect(IMAGE_ACCEPT.split(",")).toContain("." + ext.toLowerCase());
    }
    for (const type of ["image/heic", "image/heif-sequence", "image/avif", "image/example"]) {
      expect(isImageFile(new File(["x"], "photo", { type }))).toBe(true);
    }
    expect(isImageFile(new File(["x"], "heic"))).toBe(false);
    expect(isImageFile(new File(["x"], "a.png.pdf", { type: "application/pdf" }))).toBe(false);
  });

  it("preserves JPEG bytes even when the picker gives them a different MIME type", async () => {
    const close = vi.fn();
    vi.stubGlobal("createImageBitmap", async () => ({ close }));
    const original = new File([new Uint8Array([255, 216, 255, 1, 2, 3])], "photo.heic", {
      type: "image/heic",
    });
    const images: File[] = [];
    for await (const file of pdfImageFiles([original], undefined, "import")) images.push(file);
    expect(images[0].type).toBe("image/jpeg");
    expect(await images[0].arrayBuffer()).toEqual(await original.arrayBuffer());
    expect(close).toHaveBeenCalledOnce();
  });

  it("terminates a pending fallback decoder on cancellation and never reads the next file", async () => {
    const controller = new AbortController();
    const terminate = vi.fn();
    vi.stubGlobal("createImageBitmap", async () => {
      throw new Error("No native codec");
    });
    vi.stubGlobal(
      "Worker",
      class {
        terminate = terminate;
        postMessage() {
          controller.abort();
        }
      },
    );
    const first = new File(["x"], "photo.heif");
    const second = new File(["y"], "next.heif");
    const read = vi.spyOn(second, "slice");
    await expect(pdfImageFiles([first, second], controller.signal).next()).rejects.toMatchObject({
      name: "AbortError",
    });
    expect(terminate).toHaveBeenCalledOnce();
    expect(read).not.toHaveBeenCalled();
  });
});
