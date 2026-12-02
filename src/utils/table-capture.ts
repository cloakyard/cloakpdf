import { readingRect, type FracRect, type SelWord } from "./text-select.ts";

export function tableLines(words: SelWord[], area: FracRect, rotation: number) {
  const inside = words
    .filter(({ rect: r }) => {
      const x = r.xPct + r.wPct / 2,
        y = r.yPct + r.hPct / 2;
      return (
        x >= area.xPct && x <= area.xPct + area.wPct && y >= area.yPct && y <= area.yPct + area.hPct
      );
    })
    .map((word) => ({ ...word, rect: readingRect(word.rect, rotation) }));
  const middle = (w: SelWord) => w.rect.yPct + w.rect.hPct / 2;
  inside.sort((a, b) => middle(a) - middle(b));
  const lines: SelWord[][] = [];
  for (const word of inside) {
    const line = lines.at(-1);
    if (
      line &&
      middle(word) - middle(line[0]) <= 0.55 * Math.max(line[0].rect.hPct, word.rect.hPct)
    )
      line.push(word);
    else lines.push([word]);
  }
  return lines.map((line) => line.sort((a, b) => a.rect.xPct - b.rect.xPct));
}

/** Gutters must be wider than normal word spacing and clear across the selected rows. */
export function suggestDividers(lines: SelWord[][], bounds: FracRect): number[] {
  const words = lines.flat().sort((a, b) => a.rect.xPct - b.rect.xPct);
  if (!words.length) return [];
  const widths = words
    .map((w) => w.rect.wPct / Math.max(1, Array.from(w.text).length))
    .sort((a, b) => a - b);
  const minGap = Math.max(bounds.wPct * 0.014, widths[Math.floor(widths.length / 2)] * 1.45);
  let right = words[0].rect.xPct + words[0].rect.wPct;
  const cuts: number[] = [];
  for (const { rect } of words.slice(1)) {
    if (rect.xPct - right > minGap) cuts.push((right + rect.xPct) / 2);
    right = Math.max(right, rect.xPct + rect.wPct);
  }
  return cuts;
}

/** Identify a cell by its source words within the captured row. Moving a
 * divider keeps a correction when those words stay together, even if their
 * column number changes. Empty cells are anchored to their column boundaries. */
export function tableRows(lines: SelWord[][], cuts: number[], bounds: FracRect) {
  return lines.map((line, rowIndex) => {
    const groups: SelWord[][] = Array.from({ length: cuts.length + 1 }, () => []);
    let column = 0;
    for (const word of line) {
      while (column < cuts.length && word.rect.xPct + word.rect.wPct / 2 > cuts[column]) column++;
      groups[column].push(word);
    }
    const top = Math.min(...line.map((word) => word.rect.yPct));
    const bottom = Math.max(...line.map((word) => word.rect.yPct + word.rect.hPct));
    const padding = (bottom - top) * 0.35;
    const yPct = Math.max(0, top - padding);
    let position = 0;
    const cells = groups.map((words, i) => {
      const left = cuts[i - 1] ?? bounds.xPct;
      const right = cuts[i] ?? bounds.xPct + bounds.wPct;
      const start = position;
      position += words.length;
      const key = words.length
        ? `${rowIndex}/${start}-${position}`
        : `${rowIndex}/empty/${left}-${right}`;
      const original = words
        .map((word) => word.text)
        .join(" ")
        .replace(/\s+/gu, " ")
        .trim();
      const centre = words.length
        ? (words[0].rect.xPct +
            words[words.length - 1].rect.xPct +
            words[words.length - 1].rect.wPct) /
          2
        : (left + right) / 2;
      return { key, original, focusAt: (centre - bounds.xPct) / bounds.wPct };
    });
    return {
      source: { ...bounds, yPct, hPct: Math.min(1, bottom + padding) - yPct },
      cells,
    };
  });
}

export function spreadsheetText(rows: string[][], format: "tsv" | "csv" = "tsv") {
  const csv = format === "csv";
  return rows
    .map((row) =>
      row
        .map((cell) => {
          // Preserve signed numbers, and keep formula-like input literal in spreadsheet apps.
          const value =
            /^\s*[=+@-]/u.test(cell) && !/^[+-]?\d+(?:\.\d+)?%?$/u.test(cell.trim())
              ? "'" + cell
              : cell;
          const quote = /["\t\r\n]/u.test(value) || (csv && value.includes(","));
          return quote ? '"' + value.replaceAll('"', '""') + '"' : value;
        })
        .join(csv ? "," : "\t"),
    )
    .join(csv ? "\r\n" : "\n");
}
