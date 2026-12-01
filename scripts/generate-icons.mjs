import { readFile, writeFile, copyFile } from "node:fs/promises";
import { generateFavicon } from "@vite-pwa/assets-generator/api";
import sharp from "sharp";

const dir = new URL("../public/icons/", import.meta.url);
const source = await readFile(new URL("cloakpdf-app-icon.svg", dir), "utf8");
const round = new URL("../cloakpdf-mark.svg", dir);
const field = "#F0F2F6";

// The OS applies its own launcher mask. Use the master’s neutral field edge to edge.
const launcher = source
  .replace('<g clip-path="url(#tile-clip)">', "<g>")
  .replace(/^.*class="air-icon-contour[^"]*"[^>]*\/>\s*$/m, "");
if (launcher === source || launcher.includes('class="air-icon-contour')) {
  throw new Error("The square master must have a separate launcher field and contour.");
}

async function exportLauncher(name, size, maskable = false) {
  const svg = maskable
    ? launcher.replace('<g id="motif">', '<g id="motif" transform="translate(3.2 3.2) scale(.95)">')
    : launcher;
  const png = await sharp(Buffer.from(svg), { density: 576 })
    .resize(size, size)
    .flatten({ background: field })
    .png()
    .toBuffer();
  await writeFile(new URL(name, dir), png);
}

await Promise.all([
  ...[64, 192, 512].map((size) => exportLauncher(`pwa-${size}x${size}.png`, size)),
  exportLauncher("maskable-icon-512x512.png", 512, true),
  exportLauncher("apple-touch-icon.png", 180),
  copyFile(round, new URL("favicon.svg", dir)),
]);
const tab = await sharp(await readFile(round), { density: 288 })
  .resize(48, 48)
  .png()
  .toBuffer();
await writeFile(new URL("favicon.ico", dir), await generateFavicon("png", tab));
