import { useCallback, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { hitHandle, resizeBBox, TOUCH_HANDLE_RADIUS, type HandleId } from "./resize-handles.ts";
import type { StagePoint } from "./stage.tsx";
import type { FractionRect } from "./types.ts";

export const selectionBox = (r: FractionRect) => ({ x: r.xPct, y: r.yPct, w: r.wPct, h: r.hPct });

interface Drag {
  start: StagePoint;
  handle: HandleId | null;
  original?: FractionRect;
}

function rectangle({ start, handle, original }: Drag, p: StagePoint, min: number): FractionRect {
  if (handle && original) {
    const b = selectionBox(original);
    // The finger may land in the handle's hit slop. Use the actual paper
    // coordinate at release, so the edge lands exactly under the lens sight.
    const dx = p.xPct - (handle.includes("w") ? b.x : b.x + b.w);
    const dy = p.yPct - (handle.includes("n") ? b.y : b.y + b.h);
    const { x, y, w, h } = resizeBBox(b, handle, dx, dy, min);
    return { xPct: x, yPct: y, wPct: w, hPct: h };
  }
  return {
    xPct: Math.min(start.xPct, p.xPct),
    yPct: Math.min(start.yPct, p.yPct),
    wPct: Math.abs(start.xPct - p.xPct),
    hPct: Math.abs(start.yPct - p.yPct),
  };
}

/** Crop and redaction share the same page-space drag, cancellation and handles.
 * The document changes only on release; interruption discards the local draft. */
export function useBoxDrag({
  selected,
  selectionId,
  revision,
  page,
  minimum,
  commit,
  tap,
}: {
  selected?: FractionRect | null;
  selectionId?: string;
  revision?: Uint8Array;
  page: number;
  minimum: number;
  commit: (r: FractionRect, resizing: boolean) => void;
  tap?: (p: StagePoint) => void;
}) {
  const gesture = useRef<Drag | null>(null);
  const pending = useRef<FractionRect | null>(null);
  const frame = useRef<number | null>(null);
  const [draft, setDraft] = useState<{ rect: FractionRect; resizing: boolean } | null>(null);
  const reset = useCallback(() => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    gesture.current = null;
    pending.current = null;
    setDraft(null);
  }, []);
  useLayoutEffect(() => reset, [reset, revision, page, selectionId]);

  const onPointerDown = useCallback(
    (p: StagePoint, e: PointerEvent<HTMLElement>) => {
      const paper = e.target instanceof Element ? e.target.closest(".editor-paper") : null;
      const size = paper?.getBoundingClientRect();
      const handle =
        selected && size
          ? hitHandle(
              selectionBox(selected),
              p.xPct * size.width,
              p.yPct * size.height,
              size.width,
              size.height,
              undefined,
              e.pointerType === "touch" ? TOUCH_HANDLE_RADIUS : 8,
            )
          : null;
      gesture.current = { start: p, handle, original: selected ?? undefined };
    },
    [selected],
  );
  const onPointerMove = useCallback(
    (p: StagePoint) => {
      const drag = gesture.current;
      if (!drag) return;
      pending.current = rectangle(drag, p, minimum);
      if (frame.current !== null) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = null;
        if (pending.current) setDraft({ rect: pending.current, resizing: !!drag.handle });
      });
    },
    [minimum],
  );
  const onPointerUp = useCallback(
    (p: StagePoint) => {
      const drag = gesture.current;
      reset();
      if (!drag || p.pageIndex !== drag.start.pageIndex) return;
      const moved = Math.max(
        Math.abs(p.xPct - drag.start.xPct),
        Math.abs(p.yPct - drag.start.yPct),
      );
      if (moved < 0.003) {
        if (!drag.handle) tap?.(p);
        return;
      }
      const r = rectangle(drag, p, minimum);
      if (drag.handle || (r.wPct > minimum && r.hPct > minimum)) commit(r, !!drag.handle);
    },
    [commit, minimum, reset, tap],
  );
  return { draft, handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: reset } };
}
