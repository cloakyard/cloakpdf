/**
 * Minimal, dependency-free ZIP writer (STORED / no compression).
 *
 * We used to pull in JSZip just to bundle a handful of files into one download.
 * Every payload we zip is *already-compressed* data — rendered PNG page images
 * or PDF pages — so DEFLATE buys essentially nothing, and JSZip was already
 * storing them uncompressed at its default level. That makes the job a plain
 * STORED-method ZIP (PKZIP APPNOTE): per-file local headers, a central
 * directory, and an end-of-central-directory record. No compression, no ZIP64
 * (guarded — these archives are a few MB), so it's ~100 lines we can own.
 *
 * Output is verified by extracting it with the system `unzip` and byte-diffing
 * against the inputs; the structure is also pinned in tests/unit/zip.test.ts.
 */

type ZipData = Uint8Array | ArrayBuffer | Blob;

export interface ZipEntry {
  /** File name inside the archive (UTF-8; forward slashes for folders). */
  name: string;
  data: ZipData;
}

// CRC-32 (IEEE 802.3, reflected polynomial 0xEDB88320) — required per ZIP entry.
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function updateCrc(crc: number, bytes: Uint8Array): number {
  for (let i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  return crc;
}

const U32_MAX = 0xffffffff;
// Fixed, deterministic DOS timestamp = 1980-01-01 00:00:00 (the ZIP epoch).
const DOS_DATE = 0x21;
const DOS_TIME = 0x00;
const UTF8_FLAG = 0x0800; // general-purpose bit 11: file names are UTF-8

/**
 * Build a STORED (uncompressed) ZIP archive from `entries` and return it as a
 * `application/zip` Blob. Throws if the archive would exceed 4 GB (needs ZIP64)
 * or hold more than 65 535 entries.
 */
export async function makeZip(entries: ZipEntry[], signal?: AbortSignal): Promise<Blob> {
  signal?.throwIfAborted();
  if (entries.length > 0xffff) throw new Error("ZIP holds too many entries (max 65535).");

  const encoder = new TextEncoder();
  let localSize = 0;
  let centralSize = 0;
  const files = entries.map(({ name: title, data }) => {
    const name = encoder.encode(title);
    const size = data instanceof Blob ? data.size : data.byteLength;
    if (name.length > 0xffff) throw new Error("ZIP filename is too long.");
    if (size > U32_MAX) throw new Error("ZIP entry too large (ZIP64 unsupported).");
    const offset = localSize;
    localSize += 30 + name.length + size;
    centralSize += 46 + name.length;
    return { name, data, size, offset };
  });
  if (localSize + centralSize + 22 > U32_MAX) throw new Error("ZIP too large (ZIP64 unsupported).");

  // Keep page/image payloads as Blob parts. An archive-sized Uint8Array would
  // duplicate every payload and then be copied again into the download Blob.
  const parts: BlobPart[] = [];
  const directory = new Uint8Array(centralSize + 22);
  const view = new DataView(directory.buffer);
  let off = 0;
  const blockSize = 1024 * 1024;
  let deadline = performance.now() + 16;

  for (const { name, size, offset, data } of files) {
    const header = new Uint8Array(30 + name.length);
    parts.push(header);
    let crc = 0xffffffff;
    const raw = data instanceof ArrayBuffer ? new Uint8Array(data) : data;
    for (let start = 0; start < size; start += blockSize) {
      signal?.throwIfAborted();
      const end = Math.min(size, start + blockSize);
      const bytes =
        raw instanceof Blob
          ? new Uint8Array(await raw.slice(start, end, raw.type).arrayBuffer())
          : raw.subarray(start, end);
      signal?.throwIfAborted();
      const snapshot =
        bytes.buffer instanceof ArrayBuffer ? (bytes as Uint8Array<ArrayBuffer>) : bytes.slice();
      crc = updateCrc(crc, snapshot);
      if (!(raw instanceof Blob)) parts.push(new Blob([snapshot]));
      if (performance.now() >= deadline) {
        if (globalThis.scheduler?.yield) await globalThis.scheduler.yield();
        else await new Promise<void>((resolve) => setTimeout(resolve, 0));
        deadline = performance.now() + 16;
      }
    }
    crc = (crc ^ 0xffffffff) >>> 0;

    const local = new DataView(header.buffer);
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, UTF8_FLAG, true);
    local.setUint16(10, DOS_TIME, true);
    local.setUint16(12, DOS_DATE, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, size, true);
    local.setUint32(22, size, true);
    local.setUint16(26, name.length, true);
    header.set(name, 30);
    if (raw instanceof Blob) parts.push(raw);

    view.setUint32(off, 0x02014b50, true);
    view.setUint16(off + 4, 20, true);
    view.setUint16(off + 6, 20, true);
    view.setUint16(off + 8, UTF8_FLAG, true);
    view.setUint16(off + 12, DOS_TIME, true);
    view.setUint16(off + 14, DOS_DATE, true);
    view.setUint32(off + 16, crc, true);
    view.setUint32(off + 20, size, true);
    view.setUint32(off + 24, size, true);
    view.setUint16(off + 28, name.length, true);
    view.setUint32(off + 42, offset, true);
    directory.set(name, off + 46);
    off += 46 + name.length;
  }

  // End of central directory record.
  view.setUint32(off, 0x06054b50, true);
  view.setUint16(off + 4, 0, true); // this disk number
  view.setUint16(off + 6, 0, true); // disk with central directory
  view.setUint16(off + 8, files.length, true); // entries on this disk
  view.setUint16(off + 10, files.length, true); // total entries
  view.setUint32(off + 12, centralSize, true); // central directory size
  view.setUint32(off + 16, localSize, true); // central directory offset
  view.setUint16(off + 20, 0, true); // comment length

  parts.push(directory);
  signal?.throwIfAborted();
  return new Blob(parts, { type: "application/zip" });
}
