import {
  ConfigurationFiles,
  ImageMagick,
  initializeImageMagick,
  MagickFormat,
  MagickReadSettings,
  ResourceLimits,
} from "@imagemagick/magick-wasm";
import { IMAGE_CODERS } from "../utils/image-formats.ts";
import wasmUrl from "@imagemagick/magick-wasm/magick.wasm?url";

// Only allow local image coders. In particular, never interpret a file as
// commands, a document, an external URL or markup. SVG uses the browser.
async function initialize() {
  const config = ConfigurationFiles.default;
  config.policy.data = config.policy.data.replace(
    "</policymap>",
    `
    <policy domain="delegate" rights="none" pattern="*" />
    <policy domain="coder" rights="none" pattern="*" />
    <policy domain="coder" rights="read" pattern="{${IMAGE_CODERS.join(",")}}" />
    <policy domain="coder" rights="read|write" pattern="{PNG,PNG32}" />
  </policymap>`,
  );
  await initializeImageMagick(new URL(wasmUrl, self.location.href), config);
  ResourceLimits.disk = 0n;
  ResourceLimits.memory = 512n * 1024n * 1024n;
  ResourceLimits.width = ResourceLimits.height = 32768n;
  ResourceLimits.maxProfileSize = 32n * 1024n * 1024n;
}

let ready: Promise<void> | undefined;
self.onmessage = async ({ data: file }: MessageEvent<File>) => {
  try {
    await (ready ??= initialize());
    const input = new Uint8Array(await file.arrayBuffer());
    const settings = new MagickReadSettings({ frameIndex: 0, frameCount: 1 });
    settings.setDefine("heic:primary-image", "true");
    // Targa has no reliable magic bytes. Other formats are sniffed by content.
    if (/\.tga$/i.test(file.name)) settings.format = MagickFormat.Tga;
    const png = ImageMagick.read(input, settings, (image) => {
      image.autoOrient();
      image.strip();
      return image.write(
        MagickFormat.Png32,
        (bytes) => new Blob([bytes.slice()], { type: "image/png" }),
      );
    });
    self.postMessage(png);
  } catch {
    self.postMessage(null);
  }
};
