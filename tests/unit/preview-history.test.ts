import { expect, it } from "vite-plus/test";
import { EditorHistory } from "../../src/editor/history.ts";

it("repairs previews across undo/redo without changing content, plans or cursor", () => {
  const history = new EditorHistory();
  const bytes = new Uint8Array([1]);
  const pages = [{ index: 0, widthPt: 300, heightPt: 400, thumbUrl: "blob:old" }];
  const objects = [{ id: "mask", kind: "redaction" as const, pageIndex: 0 }];
  history.push({ label: "Open", bytes, pages, objects: [] });
  history.push({ label: "Redact", bytes, pages, objects });
  const transformed = [{ ...pages[0], thumbUrl: "blob:rotated" }];
  history.push({ label: "Rotate", bytes: new Uint8Array([2]), pages: transformed, objects: [] });
  history.undo();
  const before = history.current();
  expect(history.replacePreviews(bytes, pages, new Map([[0, "blob:recovered"]]))).toEqual([
    "blob:old",
  ]);
  expect(history.current()).toBe(before);
  expect(history.current()?.objects).toBe(objects);
  expect(history.current()?.pages).toBe(pages);
  expect(history.index()).toBe(1);
  expect(history.undo()).toMatchObject({ label: "Open", pages: [{ thumbUrl: "blob:recovered" }] });
  expect(history.redo()).toMatchObject({
    label: "Redact",
    pages: [{ thumbUrl: "blob:recovered" }],
  });
  expect(history.redo()).toMatchObject({ label: "Rotate", pages: [{ thumbUrl: "blob:rotated" }] });
});

it("never revokes a URL retained by another byte revision", () => {
  const history = new EditorHistory();
  const bytes = new Uint8Array([1]);
  const pages = [{ index: 0, widthPt: 300, heightPt: 400, thumbUrl: "blob:shared" }];
  history.push({ label: "Open", bytes, pages, objects: [] });
  history.push({
    label: "Edit",
    bytes: new Uint8Array([2]),
    pages: [{ ...pages[0] }],
    objects: [],
  });
  expect(history.replacePreviews(bytes, pages, new Map([[0, null]]))).toEqual([]);
  expect(history.thumbUrls()).toEqual(["blob:shared"]);
});

it("keeps Reset and Cancel targets when edits exceed the contiguous undo window", () => {
  const history = new EditorHistory(3);
  const released: string[] = [];
  history.setOnEvict((entries) => {
    const kept = new Set(history.thumbUrls());
    for (const entry of entries)
      for (const { thumbUrl } of entry.pages)
        if (thumbUrl && !kept.has(thumbUrl)) released.push(thumbUrl);
  });
  const revision = (index: number) => ({
    label: String(index),
    bytes: new Uint8Array([index]),
    pages: [{ index: 0, widthPt: 300, heightPt: 400, thumbUrl: "blob:" + index }],
    objects: [],
  });
  const original = revision(0);
  const checkpoint = revision(2);
  history.push(original);
  history.push(revision(1));
  history.push(checkpoint);
  history.markToolCheckpoint();
  for (let i = 3; i <= 9; i++) history.push(revision(i));
  expect(history.index()).toBe(9);
  expect(history.thumbUrls().sort()).toEqual(["blob:0", "blob:2", "blob:7", "blob:8", "blob:9"]);
  expect(history.undo()?.label).toBe("8");
  expect(history.undo()?.label).toBe("7");
  expect(history.undo()).toBeNull();
  expect(history.hasToolEdits()).toBe(true);
  history.cancelToolEdits();
  expect(history.current()).toBe(checkpoint);
  expect(history.hasToolEdits()).toBe(false);
  expect(history.index()).toBe(2);
  expect(history.resetToBase()).toBe(original);
  expect(history.index()).toBe(0);
  history.clear();
  expect(released.toSorted()).toEqual(Array.from({ length: 10 }, (_, i) => "blob:" + i));
});

it("starts a new tool checkpoint on a branch made before the old checkpoint", () => {
  const history = new EditorHistory();
  const entry = { bytes: new Uint8Array(), pages: [], objects: [] };
  for (const label of ["Open", "A", "B"]) history.push({ ...entry, label });
  history.markToolCheckpoint();
  history.undo();
  history.push({ ...entry, label: "New B" });
  expect(history.hasToolEdits()).toBe(true);
  history.cancelToolEdits();
  expect(history.current()?.label).toBe("A");
  expect(history.redo()?.label).toBe("New B");
});
