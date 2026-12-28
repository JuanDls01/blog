"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { SetupKey } from "@/lib/setup";
import { parts, VIEW, type Part } from "./scene";

export type FigureItem = { kind: string; name: string; spec?: string; url?: string };

const CLOSE_DELAY = 220;
/** Lets the pointer cross a neighbour on its way to the open card */
const SWITCH_DELAY = 150;

/** Matches the card's sm:w-60, so its position can be clamped to the column */
const CARD_WIDTH = "15rem";

function cardPosition({ at, side }: Part["card"]) {
  const x = `${((at[0] - VIEW.x) / VIEW.width) * 100}%`;
  const left = side === "right" ? x : `${x} - ${CARD_WIDTH}${side === "left" ? "" : " / 2"}`;
  return {
    "--x": `clamp(0%, ${left}, 100% - ${CARD_WIDTH})`,
    "--y": `${((at[1] - VIEW.y) / VIEW.height) * 100}%`,
    "--ty": side === "top" ? "-100%" : "0%",
  };
}

export function SetupFigure({
  items,
  labels,
}: {
  items: Record<SetupKey, FigureItem>;
  labels: { figure: string; link: string; newTab: string };
}) {
  const [active, setActive] = useState<SetupKey | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const show = (key: SetupKey | null, delay = 0) => {
    clearTimeout(timer.current);
    if (delay === 0) setActive(key);
    else timer.current = setTimeout(() => setActive(key), delay);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  // Touch has no pointer leaving the part, so a tap elsewhere closes the card
  useEffect(() => {
    if (!active) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [active]);

  const partElement = (key: SetupKey) => rootRef.current?.querySelector<SVGGElement>(`[data-part="${key}"]`);
  const activePart = parts.find((part) => part.key === active);
  const item = active ? items[active] : null;

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !active) return;
        if (cardRef.current?.contains(document.activeElement)) partElement(active)?.focus();
        show(null);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) show(null);
      }}
    >
      <svg
        viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}
        role="group"
        aria-label={labels.figure}
        data-focused={active ?? undefined}
        className="setup-figure block h-auto w-full"
        onClick={(e) => {
          if (e.target === e.currentTarget) show(null);
        }}
      >
        {parts.map((part) => (
          <g
            key={part.key}
            data-part={part.key}
            data-active={active === part.key || undefined}
            role="button"
            tabIndex={0}
            aria-label={`${items[part.key].kind}: ${items[part.key].name}`}
            aria-expanded={active === part.key}
            className="cursor-pointer outline-none"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") show(part.key, active && active !== part.key ? SWITCH_DELAY : 0);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") show(null, CLOSE_DELAY);
            }}
            onFocus={() => show(part.key)}
            onClick={() => show(part.key)}
            onKeyDown={(e) => {
              if (e.key !== "Enter" && e.key !== " ") return;
              e.preventDefault();
              if (active === part.key) cardRef.current?.querySelector("a")?.focus();
              else show(part.key);
            }}
          >
            {/* Behind the art, so only the outer half of the focus outline shows */}
            <path d={part.silhouette} className="setup-edge" />
            {part.art}
            <path d={part.silhouette} className="setup-shade" />
          </g>
        ))}
      </svg>

      <div className="mt-3 min-h-32 sm:mt-0 sm:min-h-0">
        {item && activePart ? (
          <div
            key={active}
            ref={cardRef}
            // Takes the focus of a press on the card; otherwise it would land on
            // <main>, and leaving the figure closes the card before the click
            tabIndex={-1}
            onPointerEnter={() => clearTimeout(timer.current)}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") show(null, CLOSE_DELAY);
            }}
            style={cardPosition(activePart.card) as React.CSSProperties}
            className="z-10 outline-none sm:absolute sm:left-[var(--x)] sm:top-[var(--y)] sm:w-60 sm:translate-y-[var(--ty)]"
          >
            <div className="animate-[bubble-in_180ms_var(--ease-out-strong)] rounded-lg border border-line bg-bg px-3.5 py-3 motion-reduce:animate-none">
              <p className="font-mono text-[12px] lowercase text-muted">{item.kind}</p>
              <p className="text-[14px] font-medium leading-snug">{item.name}</p>
              {item.spec && <p className="mt-1 text-[13px] leading-snug text-muted tabular-nums">{item.spec}</p>}
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-[13px] text-muted transition-colors duration-150 hover:text-fg"
                >
                  {labels.link}
                  <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden />
                  <span className="sr-only"> {labels.newTab}</span>
                </a>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
