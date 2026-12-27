"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const RAMP = " .:-+x08S#";
const CELL_W = 7;
const CELL_H = 10;
const SAMPLE_W = 260;
const SAMPLE_H = 60;
const FRAME_MS = 50;

type Sample = { px: Uint8ClampedArray; lum: Float32Array; lo: number; hi: number };

function loadSample(src: string): Promise<Sample> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = SAMPLE_W;
      canvas.height = SAMPLE_H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("2d context unavailable"));
      ctx.drawImage(img, 0, 0, SAMPLE_W, SAMPLE_H);
      const px = ctx.getImageData(0, 0, SAMPLE_W, SAMPLE_H).data;
      const lum = new Float32Array(SAMPLE_W * SAMPLE_H);
      let lo = 1;
      let hi = 0;
      for (let i = 0; i < lum.length; i++) {
        const l = (0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2]) / 255;
        lum[i] = l;
        lo = Math.min(lo, l);
        hi = Math.max(hi, l);
      }
      resolve({ px, lum, lo, hi });
    };
    img.onerror = reject;
    img.src = src;
  });
}

/** Coverage (0-1) of `text` over the character grid, centred in the banner. */
function textMask(text: string, cols: number, rows: number): Float32Array | null {
  const canvas = document.createElement("canvas");
  canvas.width = cols;
  canvas.height = rows;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  // Draw in CSS pixels, squashed to one pixel per character cell
  ctx.scale(1 / CELL_W, 1 / CELL_H);
  ctx.font = `700 ${rows * CELL_H * 0.85}px ${getComputedStyle(document.body).fontFamily}`;
  ctx.textAlign = "center";
  // One and a half cells between letters, or they merge at this resolution
  // (TypeScript 5.3's DOM types don't include letterSpacing yet)
  Object.assign(ctx, { letterSpacing: `${CELL_W * 1.5}px` });
  const { actualBoundingBoxAscent: ascent, actualBoundingBoxDescent: descent } = ctx.measureText(text);
  ctx.fillText(text, (cols * CELL_W) / 2, (rows * CELL_H + ascent - descent) / 2);
  const { data } = ctx.getImageData(0, 0, cols, rows);
  return Float32Array.from({ length: cols * rows }, (_, i) => data[i * 4 + 3] / 255);
}

/**
 * Animated ASCII rendering of a still photo: the sample drifts sideways
 * (mirrored at the edges so it never seams), a slow wave shifts density,
 * and characters thicken around the pointer. With `text`, the letters stand
 * out as dense characters while the photo recedes behind them.
 */
export function AsciiBanner({
  src,
  text,
  className,
}: {
  src: string;
  text?: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let sample: Sample | null = null;
    let mask: Float32Array | null = null;
    let raf = 0;
    let last = 0;
    let visible = true;
    let dpr = 1;
    let bg = "#111110";
    const pointer = { x: -1e4, y: -1e4 };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const readBackground = () => {
      bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || bg;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const cols = Math.ceil(canvas.width / (CELL_W * dpr));
      const rows = Math.ceil(canvas.height / (CELL_H * dpr));
      mask = text && cols && rows ? textMask(text, cols, rows) : null;
    };

    const draw = (t: number) => {
      if (!sample) return;
      const cw = CELL_W * dpr;
      const ch = CELL_H * dpr;
      const cols = Math.ceil(canvas.width / cw);
      const rows = Math.ceil(canvas.height / ch);
      const rect = canvas.getBoundingClientRect();
      const mx = ((pointer.x - rect.left) * dpr) / cw;
      const my = ((pointer.y - rect.top) * dpr) / ch;
      const drift = t * 1.6;
      // The cover's pastels wash out on the dark ground, so push saturation
      const satBoost = 2.6;
      const { px, lum, lo, hi } = sample;

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${9 * dpr}px ui-monospace, "Roboto Mono", monospace`;
      ctx.textBaseline = "top";

      for (let r = 0; r < rows; r++) {
        const sy = Math.min(SAMPLE_H - 1, Math.floor((r * SAMPLE_H) / rows));
        const wobble = Math.sin(r * 0.35 + t * 0.6) * 3;
        for (let k = 0; k < cols; k++) {
          let sx = ((k * SAMPLE_W) / cols + drift + wobble) % (SAMPLE_W * 2);
          if (sx < 0) sx += SAMPLE_W * 2;
          if (sx >= SAMPLE_W) sx = SAMPLE_W * 2 - sx - 1;
          const i = sy * SAMPLE_W + Math.floor(sx);

          let l = (lum[i] - lo) / Math.max(0.001, hi - lo);
          l += 0.12 * Math.sin(k * 0.21 + t * 1.3) * Math.cos(r * 0.4 - t * 0.9);
          const dist = Math.hypot(k - mx, (r - my) * 1.6);
          if (dist < 9) l += ((9 - dist) / 9) * 0.35;
          const m = mask ? mask[r * cols + k] : 0;
          if (mask) l = l * 0.35 * (1 - m) + (0.75 + l * 0.25) * m;
          l = Math.max(0, Math.min(0.999, l));

          const char = RAMP[Math.floor(l * RAMP.length)];
          if (char === " ") continue;

          const R = px[i * 4];
          const G = px[i * 4 + 1];
          const B = px[i * 4 + 2];
          const mean = (R + G + B) / 3;
          // Letters are lifted towards white so they read against the photo
          const sat = (v: number) => {
            const c = Math.max(0, Math.min(255, mean + (v - mean) * satBoost));
            return Math.round(c + (255 - c) * 0.55 * m);
          };
          ctx.fillStyle = `rgba(${sat(R)},${sat(G)},${sat(B)},${(0.5 + l * 0.5).toFixed(2)})`;
          ctx.fillText(char, k * cw, r * ch);
        }
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - last >= FRAME_MS) {
        last = now;
        draw(now / 1000);
      }
      if (!motion.matches) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onPointer = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onResize = () => {
      resize();
      start();
    };

    readBackground();
    resize();
    // The mask is drawn with the page font, which may still be loading
    if (text) document.fonts.ready.then(onResize);
    loadSample(src)
      .then((s) => {
        sample = s;
        start();
      })
      .catch(() => {});

    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    viewObserver.observe(canvas);

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", start);
    motion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(raf);
      viewObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
      motion.removeEventListener("change", start);
    };
  }, [src, text]);

  return (
    <div
      aria-hidden
      className={cn(
        "relative left-1/2 w-screen -translate-x-1/2 h-40 sm:h-52 [mask-image:linear-gradient(#000_55%,transparent)]",
        className,
      )}
    >
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  );
}
