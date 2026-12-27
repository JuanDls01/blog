"use client";

import { useEffect, useRef, useState } from "react";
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
  const [footerVisible, setFooterVisible] = useState(false);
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
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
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
    <div className={`fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 ${footerVisible ? "max-sm:hidden" : ""}`}>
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
        className="bot-bob size-11 sm:size-16 motion-reduce:hover:scale-100 motion-reduce:active:scale-100 transition-[scale] duration-200 ease-out-strong hover:scale-105 active:scale-95"
      >
        <svg viewBox="0 0 64 64" className="size-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.18)]" aria-hidden>
          <path fill="#F4D8C2" d={GHOST} />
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
