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
  summary: string;
  end: string | null;
  /** Shown next to the company when it's not a regular full-time role, like X does */
  employment: string | null;
  period: string;
  logo: { src: string; bg: string; inset: string };
};

/** Square company mark: the image sits on its brand background with an inset. */
function Logo({ logo, className }: { logo: Job["logo"]; className: string }) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] ${className}`}
      style={{ backgroundColor: logo.bg }}
    >
      {/* Sized against the mark itself: a % padding would resolve against the parent's width */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo.src}
        alt=""
        className="object-contain"
        style={{ width: `calc(100% - 2 * ${logo.inset})`, height: `calc(100% - 2 * ${logo.inset})` }}
        draggable={false}
      />
    </span>
  );
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * X-style work history: a one-line headline that expands into the full list.
 * The panel animates its height (grid rows 0fr → 1fr) so the content below
 * slides down instead of jumping; rows fade together.
 */
export function Experience({
  connector,
  jobs,
  moreLabel,
}: {
  connector: string;
  jobs: Job[];
  moreLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const currentJobs = jobs.filter((job) => job.end === null);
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
        className="group flex min-h-11 max-w-full items-center gap-2 text-left text-[14px] text-muted"
      >
        <span className="flex shrink-0 items-center gap-1">
          {currentJobs.map((job) => (
            <Logo key={job.key} logo={job.logo} className="size-5 rounded-[5px]" />
          ))}
        </span>
        <span className="min-w-0 transition-colors duration-150 group-hover:text-fg">
          {currentJobs.map((job, i) => (
            <span key={job.key}>{i > 0 && " · "}{job.summary} {connector} <span className="text-fg">{job.company}</span></span>
          ))}
        </span>
        <span className="flex shrink-0 items-center gap-1 text-faint transition-colors duration-150 group-hover:text-fg">
          <ChevronDown
            size={14}
            strokeWidth={2}
            aria-hidden
            className="transition-transform duration-200 motion-reduce:transition-none"
            style={{ transform: open ? "rotate(180deg)" : undefined, transitionTimingFunction: EASE }}
          />
        </span>
      </button>

      <div
        ref={panelRef}
        id={panelId}
        className="grid grid-cols-[minmax(0,1fr)] motion-reduce:!transition-none"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: `grid-template-rows 200ms ease-out`,
        }}
      >
        <div className="min-h-0 overflow-hidden">
          <ol className="pt-4">
            {jobs.map((job) => (
              <li
                key={job.key}
                className="group/job relative flex gap-3 pb-4 last:pb-1 motion-reduce:!transition-none"
                style={{ opacity: open ? 1 : 0, transition: "opacity 200ms ease-out" }}
              >
                {/* X-style rail: a hairline from this mark down to the next one */}
                <span
                  aria-hidden
                  className="absolute bottom-0 left-4 top-10 w-px -translate-x-1/2 bg-line group-last/job:hidden"
                />
                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden
                  className="shrink-0 transition-opacity duration-150 hover:opacity-85"
                >
                  <Logo logo={job.logo} className="size-8 rounded-[6px]" />
                </a>
                <div className="min-w-0 text-[14px] leading-5">
                  <p className="text-[14px] font-medium text-fg">{job.role}</p>
                  <p className="text-muted">
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted underline decoration-transparent underline-offset-2 transition-colors duration-150 hover:text-fg hover:decoration-faint"
                    >
                      {job.company}
                    </a>
                    {job.employment && <span> · {job.employment}</span>}
                    <span className="text-faint tabular-nums"> · {job.period}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/work"
            className="group/more ml-11 mt-1 inline-flex items-center gap-1 pb-1 text-[13px] text-muted transition-colors duration-150 hover:text-fg"
            style={{
              opacity: open ? 1 : 0,
              transition: "opacity 200ms ease-out",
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
