import { describe, expect, it } from "vite-plus/test";
import { chapterSplitPlan } from "../../src/utils/chapter-split.ts";

describe("bookmark chapter export", () => {
  it("keeps the cover, respects physical page order and uses the first top-level destination per page", () => {
    expect(
      chapterSplitPlan(
        [
          { title: "Install", level: 1, page: 4 },
          { title: "Parts", level: 1, page: 2 },
          { title: "Diagram", level: 2, page: 3 },
          { title: "Other label", level: 1, page: 4 },
          { title: "Missing", level: 1, page: 10 },
        ],
        6,
      ),
    ).toEqual([
      { fileName: "Front matter.pdf", first: 1, last: 1 },
      { fileName: "Parts.pdf", first: 2, last: 3 },
      { fileName: "Install.pdf", first: 4, last: 6 },
    ]);
    expect(chapterSplitPlan([], 6)).toEqual([]);
  });

  it("gives colliding titles unique, portable names inside the archive", () => {
    const titles = ["..\\A", "a", "A (2)", "CON", "報告", "/../", "a"];
    const names = chapterSplitPlan(
      titles.map((title, i) => ({ title, page: i + 1, level: 1 })),
      titles.length,
    );
    expect(names.map((part) => part.fileName)).toEqual([
      "A.pdf",
      "a (2).pdf",
      "A (2) (2).pdf",
      "_CON.pdf",
      "報告.pdf",
      "Chapter 6.pdf",
      "a (3).pdf",
    ]);
  });
});
