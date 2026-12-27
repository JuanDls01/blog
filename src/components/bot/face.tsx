"use client";

import { useEffect, useRef, useState } from "react";
import { cue } from "@/components/sound/sound";

type Mood = "idle" | "blink" | "happy";

const EYES: Record<Mood, string> = { idle: "o", blink: "-", happy: "^" };
const BUBBLE_MS = 6000;

/**
 * A small bot face in the corner. Its eyes are ASCII glyphs, like the banner:
 * they follow the pointer, blink now and then, and squint when hovered.
 * Clicking it cycles through a few lines about Juani.
 */
export function BotFace({ lines, label }: { lines: string[]; label: string }) {
  const faceRef = useRef<HTMLButtonElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [mood, setMood] = useState<Mood>("idle");
  const [hover, setHover] = useState(false);
  const [line, setLine] = useState<number | null>(null);
  const [mouthOpen, setMouthOpen] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMove = (e: PointerEvent) => {
      const el = faceRef.current;
      if (!el || motion.matches) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.max(1, Math.hypot(dx, dy));
      const reach = Math.min(1, d / 300);
      setLook({ x: (dx / d) * 3 * reach, y: (dy / d) * 2.5 * reach });
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let blinkTimer: ReturnType<typeof setTimeout>;
    const scheduleBlink = () => {
      blinkTimer = setTimeout(() => {
        if (!motion.matches) {
          setMood((m) => (m === "idle" ? "blink" : m));
          setTimeout(() => setMood((m) => (m === "blink" ? "idle" : m)), 130);
        }
        scheduleBlink();
      }, 2800 + Math.random() * 3200);
    };
    scheduleBlink();

    return () => {
      window.removeEventListener("pointermove", onMove);
      clearTimeout(blinkTimer);
    };
  }, []);

  useEffect(() => {
    if (line === null) return;
    const flap = setInterval(() => setMouthOpen((o) => !o), 120);
    const stopTalking = setTimeout(() => {
      clearInterval(flap);
      setMouthOpen(false);
    }, 960);
    const hide = setTimeout(() => setLine(null), BUBBLE_MS);
    return () => {
      clearInterval(flap);
      clearTimeout(stopTalking);
      clearTimeout(hide);
    };
  }, [line]);

  const eyes = EYES[hover && mood !== "blink" ? "happy" : mood];

  const speak = () => {
    cue("tap");
    setLine((current) => (current === null ? 0 : (current + 1) % lines.length));
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <div aria-live="polite" className="max-w-[240px]">
        {line !== null && (
          <p
            key={line}
            className="animate-[bubble-in_260ms_var(--ease-out-strong)] rounded-2xl rounded-br-md border border-line bg-bg px-3.5 py-2 text-[13px] leading-snug shadow-[0_10px_30px_rgba(0,0,0,0.18)] motion-reduce:animate-none"
          >
            {lines[line]}
          </p>
        )}
      </div>
      <button
        ref={faceRef}
        type="button"
        onClick={speak}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        aria-label={label}
        className="bot-bob relative flex size-14 flex-col items-center justify-center rounded-[18px] border border-white/10 bg-[#161615] font-mono text-[#f3c9a0] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-[scale] duration-200 ease-out-strong hover:scale-105 active:scale-95"
      >
        {/* Juani's fringe, the one human detail */}
        <span aria-hidden className="absolute -top-[9px] left-1/2 -translate-x-1/2 text-[13px] leading-none tracking-[-0.18em] text-[#a9cfd8]">
          ~~~
        </span>
        <span
          aria-hidden
          className="flex gap-2.5 text-[15px] font-medium leading-none transition-transform duration-150 ease-out"
          style={{ transform: `translate(${look.x}px, ${look.y}px)` }}
        >
          <span>{eyes}</span>
          <span>{eyes}</span>
        </span>
        <span aria-hidden className="mt-1 text-[11px] leading-none text-[#f3c9a0]/80">
          {mouthOpen ? "o" : "_"}
        </span>
      </button>
    </div>
  );
}
