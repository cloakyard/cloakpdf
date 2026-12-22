// Restrict the fallback decoder to still-image formats. ImageMagick also
// understands documents, URLs and scripting languages that we never need.
export const IMAGE_CODERS = [
  "AVIF HEIC HEIF TIFF TIFF64 BMP CUR ICON ICO GIF JPEG WEBP JXL JP2 J2K JPC JPM MPO",
  "PSD PSB XCF TGA PCX DCX DDS QOI XBM XPM PNM PPM PBM PGM PAM PFM EXR HDR DPX FITS",
  "MIFF MNG JNG SUN SGI PICT PCD WBMP DCM CIN PDB PALM SIXEL VICAR VIFF WPG XWD",
  "DNG 3FR ARW CR2 CR3 CRW DCR ERF FFF IIQ KDC MEF MOS MRW NEF NRW ORF PEF RAF RAW RW2 RWL SR2 SRF SRW X3F",
]
  .join(" ")
  .split(" ");

// File pickers may omit the MIME type, particularly for camera formats.
// SVG is rendered exclusively through the browser's inert image element.
const extensions = new Set([
  ...IMAGE_CODERS.map((format) => format.toLowerCase()),
  ..."jpg jpe jfif jif jfi png apng dib avifs svg heics heifs hif tif j2c jpf jpx fit fts ras pct".split(
    " ",
  ),
]);

export const IMAGE_ACCEPT = ["image/*", ...Array.from(extensions, (ext) => "." + ext)].join(",");

export function isImageFile(file: File): boolean {
  const extension = /\.([^.]+)$/.exec(file.name.toLowerCase())?.[1];
  return file.type.startsWith("image/") || (extension !== undefined && extensions.has(extension));
}
