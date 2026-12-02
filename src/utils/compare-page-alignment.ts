/** Page numbers are one-based, as shown in the two source PDFs. */
export type ComparedPages = { original: number | null; modified: number | null };

type PageFingerprint = { image: string; text: string; phrases: Set<string> };

export function pageFingerprint(image: string, text: string): PageFingerprint {
  const words = text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const phrases = new Set<string>();
  // Sample nearby words together so a running header by itself doesn't identify a page.
  const stride = Math.max(1, Math.ceil(words.length / 64));
  for (let i = 0; i + 1 < words.length; i += stride) phrases.add(words[i] + " " + words[i + 1]);
  return { image, text: words.join(" "), phrases };
}

function matchScore(a: PageFingerprint, b: PageFingerprint) {
  if (a.image === b.image) return 16;
  if (a.text && a.text === b.text) return 10;
  if (Math.min(a.phrases.size, b.phrases.size) >= 3) {
    let shared = 0;
    for (const phrase of a.phrases) if (b.phrases.has(phrase)) shared++;
    if (2 * shared >= 0.55 * (a.phrases.size + b.phrases.size)) return 6;
  }
  // A replacement is still useful side by side when no stronger match is available.
  return 1;
}

function uniqueImages(pages: PageFingerprint[]) {
  const positions = new Map<string, number>();
  pages.forEach(({ image }, i) => positions.set(image, positions.has(image) ? -1 : i));
  return positions;
}

/** Longest ordered sequence of visually identical, unambiguous pages (patience diff). */
function anchors(left: PageFingerprint[], right: PageFingerprint[]) {
  const inLeft = uniqueImages(left);
  const inRight = uniqueImages(right);
  const candidates: Array<{ i: number; j: number; previous: number }> = [];
  const ends: number[] = [];
  left.forEach(({ image }, i) => {
    const j = inRight.get(image);
    if (inLeft.get(image) !== i || j === undefined || j < 0) return;
    let lo = 0;
    let hi = ends.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (candidates[ends[mid]].j < j) lo = mid + 1;
      else hi = mid;
    }
    candidates.push({ i, j, previous: lo ? ends[lo - 1] : -1 });
    ends[lo] = candidates.length - 1;
  });
  const ordered = [];
  for (let k = ends.at(-1) ?? -1; k >= 0; k = candidates[k].previous) ordered.push(candidates[k]);
  return ordered.reverse();
}

export function alignComparisonPages(left: PageFingerprint[], right: PageFingerprint[]) {
  const pairs: ComparedPages[] = [];
  let a = 0;
  let b = 0;
  function gap(endA: number, endB: number) {
    // Repeated pages need no unique anchor when their immediate neighbours agree.
    while (a < endA && b < endB && left[a].image === right[b].image)
      pairs.push({ original: ++a, modified: ++b });
    const tail = endA;
    while (a < endA && b < endB && left[endA - 1].image === right[endB - 1].image) {
      endA--;
      endB--;
    }
    const rows = endA - a;
    const cols = endB - b;
    // Keep memory bounded for exceptionally long regions with no unique visual anchors.
    // Such regions still preserve every source page in order.
    if (rows && cols && rows * cols <= 160_000) {
      const step = cols + 1;
      const scores = new Uint32Array((rows + 1) * step);
      const direction = new Uint8Array(rows * cols);
      for (let i = rows - 1; i >= 0; i--) {
        for (let j = cols - 1; j >= 0; j--) {
          const k = i * step + j;
          const match = matchScore(left[a + i], right[b + j]) + scores[k + step + 1];
          const remove = scores[k + step];
          const add = scores[k + 1];
          scores[k] = Math.max(match, remove, add);
          // Pair the earliest available copies of repeated pages on ties.
          direction[i * cols + j] = scores[k] === match ? 0 : scores[k] === remove ? 1 : 2;
        }
      }
      const startA = a;
      const startB = b;
      while (a < endA && b < endB) {
        const dir = direction[(a - startA) * cols + b - startB];
        pairs.push({ original: dir === 2 ? null : ++a, modified: dir === 1 ? null : ++b });
      }
    }
    while (a < endA || b < endB)
      pairs.push({ original: a < endA ? ++a : null, modified: b < endB ? ++b : null });
    while (a < tail) pairs.push({ original: ++a, modified: ++b });
  }
  for (const anchor of anchors(left, right)) {
    gap(anchor.i, anchor.j);
    pairs.push({ original: ++a, modified: ++b });
  }
  gap(left.length, right.length);
  return pairs;
}
