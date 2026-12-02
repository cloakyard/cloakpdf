// history.ts — Linear undo/redo for the canvas editor.
//
// CRITICAL DIVERGENCE FROM CLOAKIMG: entries are NOT rendered page rasters.
// CloakIMG snapshots a full canvas bitmap per commit, which is fine for one
// image but would blow memory on a 50-page PDF. Each entry here holds the
// cheap, serializable doc state — `bytes` (by reference for overlay-only
// edits, a fresh array only after a true byte transform), the page-meta list,
// and the overlay objects. Rasters are re-derived from the renderer on demand.

import type { CanvasObject, PageMeta } from "./doc.ts";

export interface HistoryEntry {
  label: string;
  bytes: Uint8Array;
  pages: PageMeta[];
  objects: CanvasObject[];
}

/** Ref-held by EditorContext so commits don't trigger re-renders directly; a
 *  version counter notifies subscribers instead (mirrors CloakIMG's pattern). */
export class EditorHistory {
  private stack: HistoryEntry[] = [];
  private cursor = -1;
  private offset = 0;
  // Undo keeps a contiguous window. Reset and tool Cancel must still be able
  // to reach their targets after those entries age out of that window.
  private base: HistoryEntry | null = null;
  private checkpoint: HistoryEntry | null = null;
  private checkpointIndex = -1;
  private readonly cap: number;
  private onEvict: ((entries: HistoryEntry[]) => void) | null = null;

  constructor(cap = 40) {
    this.cap = cap;
  }

  /** Register a sink for entries that drop off the stack (redo-tail discard,
   *  cap-trim, clear). Entries hold page thumbnails as blob: URLs; the sink
   *  revokes the ones no longer reachable. It MUST diff against {@link thumbUrls}
   *  — overlay-only commits share one `pages` array by reference, so a dropped
   *  entry's URL may still belong to a surviving one. */
  setOnEvict(fn: (entries: HistoryEntry[]) => void): void {
    this.onEvict = fn;
  }

  private emitEvict(entries: HistoryEntry[]): void {
    if (entries.length > 0) this.onEvict?.(entries);
  }

  private retainedEntries(): Set<HistoryEntry> {
    const entries = new Set(this.stack);
    if (this.base) entries.add(this.base);
    if (this.checkpoint) entries.add(this.checkpoint);
    return entries;
  }

  /** Distinct, non-null page thumbnail URLs referenced by entries currently on
   *  the stack — the live set the evict sink keeps; everything else is freeable. */
  thumbUrls(): string[] {
    const urls = new Set<string>();
    const pageSets = new Set(Array.from(this.retainedEntries(), (entry) => entry.pages));
    for (const pages of pageSets)
      for (const page of pages) if (page.thumbUrl) urls.add(page.thumbUrl);
    return [...urls];
  }

  /** Thumbnails are a transient cache, shared by snapshots of the same bytes.
   * Repair only that cache; document/geometry identity, edits and cursor survive. */
  replacePreviews(
    bytes: Uint8Array,
    livePages: PageMeta[],
    replacements: Map<number, string | null>,
  ): string[] {
    const pageSets = new Set([
      livePages,
      ...Array.from(this.retainedEntries())
        .filter((entry) => entry.bytes === bytes)
        .map((entry) => entry.pages),
    ]);
    const old = new Set<string>();
    for (const pages of pageSets)
      for (const [index, url] of replacements) {
        const page = pages[index];
        if (!page) continue;
        if (page.thumbUrl) old.add(page.thumbUrl);
        page.thumbUrl = url;
      }
    if (!old.size) return [];
    const retained = new Set([
      ...this.thumbUrls(),
      ...livePages.flatMap((page) => (page.thumbUrl ? [page.thumbUrl] : [])),
    ]);
    return [...old].filter((url) => !retained.has(url));
  }

  clear(): void {
    const dropped = [...this.retainedEntries()];
    this.base = null;
    this.checkpoint = null;
    this.checkpointIndex = -1;
    this.offset = 0;
    this.stack = [];
    this.cursor = -1;
    this.emitEvict(dropped);
  }

  /** Push a new entry, discarding any redo tail above the cursor and trimming
   *  the oldest entries past the cap (cursor follows the trim). Dropped entries
   *  are handed to the evict sink so their thumbnails can be revoked. */
  push(entry: HistoryEntry): void {
    this.base ??= entry;
    // A new edit after undoing past tool entry starts a new branch there.
    if (this.index() < this.checkpointIndex) this.markToolCheckpoint();
    const redoTail = this.stack.slice(this.cursor + 1);
    this.stack = this.stack.slice(0, this.cursor + 1);
    this.stack.push(entry);
    let trimmed: HistoryEntry[] = [];
    if (this.stack.length > this.cap) {
      const overflow = this.stack.length - this.cap;
      trimmed = this.stack.slice(0, overflow);
      this.stack = this.stack.slice(overflow);
      this.offset += overflow;
    }
    this.cursor = this.stack.length - 1;
    this.emitEvict([...redoTail, ...trimmed]);
  }

  current(): HistoryEntry | null {
    return this.stack[this.cursor] ?? null;
  }

  index(): number {
    return this.offset + this.cursor;
  }

  markToolCheckpoint(): void {
    const previous = this.checkpoint;
    this.checkpoint = this.current();
    this.checkpointIndex = this.index();
    if (previous && previous !== this.base && !this.stack.includes(previous))
      this.emitEvict([previous]);
  }

  hasToolEdits(): boolean {
    return this.checkpoint !== null && this.index() > this.checkpointIndex;
  }

  cancelToolEdits(): void {
    if (!this.hasToolEdits() || !this.checkpoint) return;
    if (this.checkpointIndex >= this.offset) {
      this.cursor = this.checkpointIndex - this.offset;
      return;
    }
    // Intermediate edits have already expired. Keep Undo/Redo contiguous.
    const dropped = this.stack;
    this.stack = [this.checkpoint];
    this.offset = this.checkpointIndex;
    this.cursor = 0;
    this.emitEvict(dropped);
  }

  canUndo(): boolean {
    return this.cursor > 0;
  }

  canRedo(): boolean {
    return this.cursor < this.stack.length - 1;
  }

  undo(): HistoryEntry | null {
    if (!this.canUndo()) return null;
    this.cursor -= 1;
    return this.current();
  }

  redo(): HistoryEntry | null {
    if (!this.canRedo()) return null;
    this.cursor += 1;
    return this.current();
  }

  /** Restore the opened document even if its ordinary undo entry has expired. */
  resetToBase(): HistoryEntry | null {
    const base = this.base;
    if (!base) return null;
    const dropped = this.retainedEntries();
    dropped.delete(base);
    this.stack = [base];
    this.offset = 0;
    this.cursor = 0;
    this.checkpoint = base;
    this.checkpointIndex = 0;
    this.emitEvict([...dropped]);
    return base;
  }
}
