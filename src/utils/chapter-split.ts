interface Chapter {
  fileName: string;
  first: number;
  last: number;
}

/** Convert top-level, in-document destinations into disjoint inclusive PDF page ranges. */
export function chapterSplitPlan(
  bookmarks: readonly { title: string; page: number; level: number }[],
  pageCount: number,
): Chapter[] {
  const starts = new Map<number, string>();
  for (const { page, title, level } of bookmarks) {
    if (
      level === 1 &&
      Number.isInteger(page) &&
      page >= 1 &&
      page <= pageCount &&
      !starts.has(page)
    )
      starts.set(page, title);
  }
  if (!starts.size) return [];
  if (!starts.has(1)) starts.set(1, "Front matter");
  const entries = [...starts].sort(([a], [b]) => a - b);
  const used = new Set<string>();
  const suffixes = new Map<string, number>();
  return entries.map(([first, title], i) => {
    // Each bookmark is an untrusted title, never an archive path. Keep names
    // portable across Windows/macOS, including Unicode/case collisions.
    const cleaned = title
      .normalize("NFC")
      .replace(/[<>:"/\\|?*\p{Cc}\p{Cf}]/gu, " ")
      .replace(/\s+/gu, " ")
      .replace(/^[. ]+|[. ]+$/gu, "");
    let stem =
      Array.from(cleaned)
        .slice(0, 54)
        .join("")
        .trimEnd()
        .replace(/[. ]+$/u, "") || `Chapter ${i + 1}`;
    if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(stem)) stem = "_" + stem;
    const base = stem.toLowerCase();
    let name = stem;
    let suffix = suffixes.get(base) ?? 2;
    while (used.has(name.toLowerCase())) name = `${stem} (${suffix++})`;
    suffixes.set(base, suffix);
    used.add(name.toLowerCase());
    return { fileName: `${name}.pdf`, first, last: (entries[i + 1]?.[0] ?? pageCount + 1) - 1 };
  });
}
