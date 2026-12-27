"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cue } from "@/components/sound/sound";

const BUBBLE_MS = 6000;
const GHOST =
  "M8 32C8 17 18.5 7 32 7s24 10 24 25v16c0 5.5-5.5 8-9 4-2.5-3-6.5-3-8.5.5-2 3.5-4 5-6.5 5s-4.5-1.5-6.5-5c-2-3.5-6-3.5-8.5-.5-3.5 4-9 1.5-9-4V32Z";

/**
 * Corner ghost, coloured like the clouds banner. Its eyes follow the pointer
 * and blink now and then; clicking it cycles through a few lines about Juani.
 */
export function BotFace({ lines, label }: { lines: string[]; label: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  // useId returns ":r1:"; colons are unsafe inside url(#…) references
  const gradientId = `ghost${useId().replace(/:/g, "")}`;
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [line, setLine] = useState<number | null>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el || motion.matches) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.max(1, Math.hypot(dx, dy));
      const reach = Math.min(1, d / 260);
      setLook({ x: (dx / d) * 4 * reach, y: (dy / d) * 3 * reach });
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let timer: ReturnType<typeof setTimeout>;
    const scheduleBlink = () => {
      timer = setTimeout(() => {
        if (!motion.matches) {
          setBlink(true);
          setTimeout(() => setBlink(false), 140);
        }
        scheduleBlink();
      }, 2600 + Math.random() * 3400);
    };
    scheduleBlink();

    return () => {
      window.removeEventListener("pointermove", onMove);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (line === null) return;
    const hide = setTimeout(() => setLine(null), BUBBLE_MS);
    return () => clearTimeout(hide);
  }, [line]);

  const speak = () => {
    cue("tap");
    setLine((current) => (current === null ? 0 : (current + 1) % lines.length));
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      <div aria-live="polite" className="max-w-[240px]">
        {line !== null && (
          <p
            key={line}
            className="animate-[bubble-in_260ms_var(--ease-out-strong)] rounded-2xl rounded-br-md border border-line bg-bg px-3.5 py-2 text-[13px] leading-snug shadow-[0_10px_30px_rgba(0,0,0,0.4)] motion-reduce:animate-none"
          >
            {lines[line]}
          </p>
        )}
      </div>
      <button
        ref={ref}
        type="button"
        onClick={speak}
        aria-label={label}
        className="bot-bob size-16 transition-[scale] duration-200 ease-out-strong hover:scale-105 active:scale-95"
      >
        <svg viewBox="0 0 64 64" className="size-full drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)]" aria-hidden>
          <defs>
            {/* Layered like the banner's sky: warm peach, a cool sky glow from below, a soft light from above */}
            <linearGradient id={`${gradientId}-base`} x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#fbe0c4" />
              <stop offset="100%" stopColor="#f2b78e" />
            </linearGradient>
            <radialGradient id={`${gradientId}-sky`} cx="0.85" cy="1" r="0.8">
              <stop offset="0%" stopColor="#9ccad6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#9ccad6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${gradientId}-light`} cx="0.32" cy="0.16" r="0.5">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path fill={`url(#${gradientId}-base)`} d={GHOST} />
          <path fill={`url(#${gradientId}-sky)`} d={GHOST} />
          <path fill={`url(#${gradientId}-light)`} d={GHOST} />
          <ellipse cx="19" cy="40" rx="3.6" ry="2.2" fill="#f08a7e" opacity="0.45" />
          <ellipse cx="45" cy="40" rx="3.6" ry="2.2" fill="#f08a7e" opacity="0.45" />
          <g style={{ transform: `translate(${look.x}px, ${look.y}px)`, transition: "transform 150ms ease-out" }}>
            <rect
              x="22.5"
              y={blink ? 30 : 25.5}
              width="5"
              height={blink ? 1.6 : 10}
              rx="2.5"
              fill="#1c1712"
            />
            <rect
              x="36.5"
              y={blink ? 30 : 25.5}
              width="5"
              height={blink ? 1.6 : 10}
              rx="2.5"
              fill="#1c1712"
            />
          </g>
        </svg>
      </button>
    </div>
  );
}
