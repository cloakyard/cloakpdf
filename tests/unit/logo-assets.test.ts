import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vite-plus/test";

const ROOT = resolve(import.meta.dirname, "../..");

function read(relativePath: string): string {
  return readFileSync(resolve(ROOT, relativePath), "utf8");
}

function readPng(relativePath: string): {
  width: number;
  height: number;
  hasTransparency: boolean;
} {
  const bytes = readFileSync(resolve(ROOT, relativePath));
  expect(bytes.subarray(1, 4).toString("ascii")).toBe("PNG");

  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  const colorType = bytes[25];
  let hasTransparencyChunk = false;

  for (let offset = 8; offset + 12 <= bytes.length;) {
    const length = bytes.readUInt32BE(offset);
    const type = bytes.subarray(offset + 4, offset + 8).toString("ascii");
    if (type === "tRNS") hasTransparencyChunk = true;
    offset += length + 12;
  }

  return {
    width,
    height,
    hasTransparency: colorType === 4 || colorType === 6 || hasTransparencyChunk,
  };
}

async function readCornerPixels(relativePath: string): Promise<number[][]> {
  const { data, info } = await sharp(resolve(ROOT, relativePath))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const points = [
    [0, 0],
    [info.width - 1, 0],
    [0, info.height - 1],
    [info.width - 1, info.height - 1],
  ] as const;
  return points.map(([x, y]) => {
    const offset = (y * info.width + x) * 4;
    return Array.from(data.subarray(offset, offset + 4));
  });
}

async function readMinimumAlpha(relativePath: string): Promise<number> {
  const { data, info } = await sharp(resolve(ROOT, relativePath))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  let minimum = 255;
  for (let offset = 3; offset < data.length; offset += info.channels) {
    minimum = Math.min(minimum, data[offset]);
  }
  return minimum;
}

async function readGlyphRadiusFraction(): Promise<number> {
  const { data, info } = await sharp(resolve(ROOT, "public/icons/maskable-icon-512x512.png"))
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const field = [240, 242, 246];
  let maxRadius = 0;
  for (let offset = 0; offset < data.length; offset += info.channels) {
    if (field.every((value, channel) => Math.abs(data[offset + channel] - value) <= 1)) continue;
    const index = offset / info.channels;
    const x = (index % info.width) + 0.5 - info.width / 2;
    const y = Math.floor(index / info.width) + 0.5 - info.height / 2;
    maxRadius = Math.max(maxRadius, Math.hypot(x, y));
  }
  return maxRadius / info.width;
}

describe("Cloakyard family logo contract", () => {
  it("ships the corner-sleeve report on the web and in browser tabs", () => {
    const mark = read("public/cloakpdf-mark.svg");
    expect(read("public/icons/favicon.svg")).toContain('id="glass-cut"');
    expect(mark).toContain('id="insert"');
    expect(mark).toContain('id="glass-cut"');
    expect(mark).toContain("prefers-color-scheme: dark");
    for (const [appearance, field, primary] of [
      ["light", "#f1f3f6", "#367cc8"],
      ["dark", "#22272f", "#4d91cf"],
    ]) {
      const source = read(`public/cloakpdf-mark-${appearance}.svg`);
      expect(source).toContain(field);
      expect(source).toContain(primary);
      expect(source).toMatch(/<circle[^>]+r="78\.8"/);
    }
    for (const appearance of ["light", "dark"]) {
      const asset = `composer/cloakpdf-${appearance}.webp`;
      expect(read("index.html")).toContain('href="/' + asset + '"');
      expect(readFileSync(resolve(ROOT, "public", asset)).toString("ascii", 8, 12)).toBe("WEBP");
    }
  });

  it("uses the approved square SVG as the installed-app master", () => {
    const source = read("public/icons/cloakpdf-app-icon.svg");
    expect(source).toContain('viewBox="0 0 128 128"');
    expect(source).toContain("air-icon-contour");
    expect(source).toContain('id="motif"');
    expect(source).toContain('id="insert"');
  });

  it("keeps the complete installed launcher glyph inside the maskable safe circle", async () => {
    const radius = await readGlyphRadiusFraction();
    expect(radius).toBeGreaterThan(0.25);
    expect(radius).toBeLessThanOrEqual(0.4);
  });

  it("ships the expected raster sizes with opaque phone icons", () => {
    const expectedSizes = [
      ["public/icons/pwa-64x64.png", 64],
      ["public/icons/pwa-192x192.png", 192],
      ["public/icons/pwa-512x512.png", 512],
      ["public/icons/maskable-icon-512x512.png", 512],
      ["public/icons/apple-touch-icon.png", 180],
    ] as const;

    for (const [path, size] of expectedSizes) {
      const png = readPng(path);
      expect([png.width, png.height]).toEqual([size, size]);
    }

    expect(readPng("public/icons/maskable-icon-512x512.png").hasTransparency).toBe(false);
    expect(readPng("public/icons/apple-touch-icon.png").hasTransparency).toBe(false);
  });

  it("keeps every installed icon fully opaque", async () => {
    for (const path of [
      "public/icons/pwa-64x64.png",
      "public/icons/pwa-192x192.png",
      "public/icons/pwa-512x512.png",
      "public/icons/maskable-icon-512x512.png",
      "public/icons/apple-touch-icon.png",
    ]) {
      expect(await readMinimumAlpha(path), `${path} must not contain transparent pixels`).toBe(255);
    }
  });

  it("keeps every installed-icon corner opaque and free of white framing", async () => {
    for (const path of [
      "public/icons/pwa-64x64.png",
      "public/icons/pwa-192x192.png",
      "public/icons/pwa-512x512.png",
      "public/icons/maskable-icon-512x512.png",
      "public/icons/apple-touch-icon.png",
    ]) {
      for (const [red, green, blue, alpha] of await readCornerPixels(path)) {
        expect(alpha, `${path} must be full bleed`).toBe(255);
        expect([red, green, blue]).toEqual([240, 242, 246]);
      }
    }
  });

  it("declares the maskable launcher asset and removes the generic logo name", () => {
    const viteConfig = read("vite.config.ts");
    for (const path of ["pwa-64x64.png", "pwa-192x192.png", "pwa-512x512.png"]) {
      const iconStart = viteConfig.indexOf(`src: "icons/${path}"`);
      const iconEnd = viteConfig.indexOf("},", iconStart);
      expect(viteConfig.slice(iconStart, iconEnd), `${path} must declare purpose any`).toContain(
        'purpose: "any"',
      );
    }
    expect(viteConfig).toContain('src: "icons/maskable-icon-512x512.png"');
    expect(viteConfig).toContain('purpose: "maskable"');

    expect(read("index.html")).toContain('sizes="180x180"');
    expect(existsSync(resolve(ROOT, "public/icons/logo.svg"))).toBe(false);
  });
});
