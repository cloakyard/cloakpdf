import { useCallback, useRef, type RefObject } from "react";

const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(high, n));

/** Sample the displayed PDF and overlay together. The lens lives outside the
 * transformed paper, so its size and the clearance around the finger stay fixed. */
export function useTouchMagnifier(
  stageRef: RefObject<HTMLDivElement | null>,
  imageRef: RefObject<HTMLImageElement | null>,
  overlayRef: RefObject<HTMLCanvasElement | null>,
) {
  const lensRef = useRef<HTMLCanvasElement>(null);
  const point = useRef<{ x: number; y: number } | null>(null);
  const frame = useRef<number | null>(null);
  const paint = useCallback(() => {
    const lens = lensRef.current;
    const photo = imageRef.current;
    const overlay = overlayRef.current;
    const stage = stageRef.current;
    const touch = point.current;
    if (!lens || !photo?.complete || !photo.naturalWidth || !overlay || !stage || !touch) return;
    const ctx = lens.getContext("2d");
    if (!ctx) return;
    const page = photo.getBoundingClientRect();
    const bounds = stage.getBoundingClientRect();
    const viewport = window.visualViewport;
    const left = Math.max(bounds.left, viewport?.offsetLeft ?? 0) + 6;
    const top = Math.max(bounds.top, viewport?.offsetTop ?? 0) + 6;
    const right =
      Math.min(bounds.right, (viewport?.offsetLeft ?? 0) + (viewport?.width ?? innerWidth)) - 6;
    const bottom =
      Math.min(bounds.bottom, (viewport?.offsetTop ?? 0) + (viewport?.height ?? innerHeight)) - 6;
    const w = Math.min(112, right - left);
    const h = Math.min(72, bottom - top);
    if (!page.width || !page.height || w < 48 || h < 32) {
      lens.hidden = true;
      return;
    }
    const x = clamp(touch.x, page.left, page.right);
    const y = clamp(touch.y, page.top, page.bottom);
    const gap = 22;
    let lx = clamp(touch.x - w / 2, left, right - w);
    let ly = touch.y - gap - h;
    if (ly < top) {
      ly = touch.y + gap;
      if (ly + h > bottom) {
        // Short landscape stages may have space beside the contact only.
        lx = touch.x - left > right - touch.x ? touch.x - gap - w : touch.x + gap;
        lx = clamp(lx, left, right - w);
        ly = clamp(touch.y - h / 2, top, bottom - h);
      }
    }
    ly = clamp(ly, top, bottom - h);
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const bw = Math.round(w * dpr),
      bh = Math.round(h * dpr);
    if (lens.width !== bw || lens.height !== bh) {
      lens.width = bw;
      lens.height = bh;
    }
    ctx.setTransform(bw / w, 0, 0, bh / h, 0, 0);
    ctx.fillStyle = "white"; // PDF paper, even in the dark theme.
    ctx.fillRect(0, 0, w, h);
    const zoom = 2.25;
    const dx = w / 2 - (x - page.left) * zoom;
    const dy = h / 2 - (y - page.top) * zoom;
    // object-fit: contain can letterbox the thumbnail by a fractional pixel.
    const scale = Math.min(page.width / photo.naturalWidth, page.height / photo.naturalHeight);
    const imageW = photo.naturalWidth * scale;
    const imageH = photo.naturalHeight * scale;
    ctx.drawImage(
      photo,
      dx + ((page.width - imageW) * zoom) / 2,
      dy + ((page.height - imageH) * zoom) / 2,
      imageW * zoom,
      imageH * zoom,
    );
    ctx.drawImage(overlay, dx, dy, page.width * zoom, page.height * zoom);
    // A dual-tone, open-centre sight stays legible over ink and white paper.
    ctx.beginPath();
    for (const [vx, vy] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ] as const) {
      ctx.moveTo(w / 2 + vx * 4, h / 2 + vy * 4);
      ctx.lineTo(w / 2 + vx * 10, h / 2 + vy * 10);
    }
    ctx.strokeStyle = "white";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.strokeStyle = "black";
    ctx.lineWidth = 1;
    ctx.stroke();
    lens.style.width = w + "px";
    lens.style.height = h + "px";
    lens.style.transform = `translate(${lx - bounds.left}px, ${ly - bounds.top}px)`;
    lens.hidden = false;
  }, [imageRef, overlayRef, stageRef]);

  const refresh = useCallback(() => {
    if (!point.current || frame.current !== null) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      paint();
    });
  }, [paint]);
  const show = useCallback(
    (x: number, y: number) => {
      point.current = { x, y };
      refresh();
    },
    [refresh],
  );
  const hide = useCallback(() => {
    point.current = null;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    if (lensRef.current) lensRef.current.hidden = true;
  }, []);
  return { lensRef, show, hide, refresh };
}
