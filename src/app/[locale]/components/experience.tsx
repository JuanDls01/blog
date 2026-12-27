"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cue } from "@/components/sound/sound";

export type Job = {
  key: string;
  company: string;
  url: string;
  role: string;
  meta: string;
  period: string;
  logo: { src: string; bg: string; inset: string };
};

/** Square company mark: the image sits on its brand background with an inset. */
function Logo({ logo, className }: { logo: Job["logo"]; className: string }) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] ${className}`}
      style={{ backgroundColor: logo.bg, padding: logo.inset }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo.src} alt="" className="size-full object-contain" draggable={false} />
    </span>
  );
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * X-style work history: a one-line headline that expands into the full list.
 * The panel animates its height (grid rows 0fr → 1fr) so the content below
 * slides down instead of jumping; rows fade in one after another.
 */
export function Experience({
  headline,
  jobs,
  moreLabel,
}: {
  headline: React.ReactNode;
  jobs: Job[];
  moreLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  // Keep the collapsed list out of the tab order and the accessibility tree
  useEffect(() => {
    if (panelRef.current) panelRef.current.inert = !open;
  }, [open]);

  const toggle = () => {
    cue(open ? "close" : "open");
    setOpen(!open);
  };

  return (
    <div>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex h-6 max-w-full items-center gap-2 text-left text-[14px] text-muted"
      >
        <span className="flex shrink-0 items-center">
          {jobs.slice(0, 3).map((job, i) => (
            <Logo
              key={job.key}
              logo={job.logo}
              className={`size-5 rounded-[5px] ring-2 ring-bg ${i > 0 ? "-ml-1.5" : ""}`}
            />
          ))}
        </span>
        <span className="min-w-0 truncate transition-colors duration-150 group-hover:text-fg [&_b]:font-normal [&_b]:text-fg">
          {headline}
        </span>
        <span className="flex shrink-0 items-center gap-1 text-faint transition-colors duration-150 group-hover:text-fg">
          +{jobs.length - 2}
          <ChevronDown
            size={14}
            strokeWidth={2}
            aria-hidden
            className="transition-transform duration-300"
            style={{ transform: open ? "rotate(180deg)" : undefined, transitionTimingFunction: EASE }}
          />
        </span>
      </button>

      <div
        ref={panelRef}
        id={panelId}
        className="grid motion-reduce:!transition-none"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: `grid-template-rows ${open ? 380 : 280}ms ${EASE} ${open ? 0 : 60}ms`,
        }}
      >
        <div className="min-h-0 overflow-hidden">
          <ol className="pt-4">
            {jobs.map((job, i) => (
              <li
                key={job.key}
                className="relative flex gap-3 pb-3 last:pb-1 motion-reduce:!transition-none"
                style={{
                  opacity: open ? 1 : 0,
                  transform: open ? "none" : "translateY(-4px)",
                  transition: `opacity ${open ? 320 : 120}ms ease, transform 380ms ${EASE}`,
                  transitionDelay: open ? `${60 + i * 45}ms` : "0ms",
                }}
              >
                {i < jobs.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute left-5 top-[46px] bottom-1.5 w-0 -translate-x-1/2 border-l-2 border-dotted border-faint/70"
                  />
                )}
                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden
                  className="shrink-0 transition-opacity duration-150 hover:opacity-85"
                >
                  <Logo logo={job.logo} className="size-10 rounded-[6px]" />
                </a>
                <div className="min-w-0 text-[14px] leading-5">
                  <p className="text-[15px] font-medium text-fg">{job.role}</p>
                  <p className="text-muted">
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-fg/85 underline decoration-transparent underline-offset-2 transition-colors duration-150 hover:text-fg hover:decoration-faint"
                    >
                      {job.company}
                    </a>
                    {job.meta && <span> · {job.meta}</span>}
                  </p>
                  <p className="text-muted tabular-nums">{job.period}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/work"
            className="group/more ml-[52px] mt-1 inline-flex items-center gap-1 pb-1 text-[13px] text-muted transition-colors duration-150 hover:text-fg"
            style={{
              opacity: open ? 1 : 0,
              transition: `opacity ${open ? 320 : 120}ms ease ${open ? 60 + jobs.length * 45 : 0}ms`,
            }}
          >
            {moreLabel}
            <ArrowRight size={13} aria-hidden className="transition-transform duration-200 group-hover/more:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
