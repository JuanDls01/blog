"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cue } from "@/components/sound/sound";

export type Job = {
  key: string;
  company: string;
  role: string;
  meta: string;
  period: string;
  logo: { src: string; bg: string } | { initial: string; bg: string };
};

function Logo({ logo, size }: { logo: Job["logo"]; size: "sm" | "md" }) {
  const box = size === "sm" ? "size-4 rounded-[4px] text-[9px]" : "size-9 rounded-[7px] text-sm";
  return (
    <span
      className={`${box} flex shrink-0 items-center justify-center overflow-hidden font-semibold text-white ring-1 ring-line`}
      style={{ backgroundColor: logo.bg }}
    >
      {"src" in logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo.src} alt="" className="size-[70%] object-contain" />
      ) : (
        logo.initial
      )}
    </span>
  );
}

/**
 * X-style work history: a one-line headline that expands into the full list.
 * The panel animates its height (grid rows 0fr → 1fr) so the content below
 * slides down instead of jumping.
 */
export function Experience({ headline, jobs }: { headline: React.ReactNode; jobs: Job[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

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
        className="group -mx-1.5 flex max-w-full items-center gap-2 rounded-lg px-1.5 py-1 text-left text-[13.5px] text-muted transition-colors duration-150 hover:text-fg"
      >
        <span className="flex shrink-0">
          {jobs.slice(0, 3).map((job, i) => (
            <span key={job.key} className={i > 0 ? "-ml-1.5" : undefined}>
              <Logo logo={job.logo} size="sm" />
            </span>
          ))}
        </span>
        <span className="min-w-0 truncate [&_b]:font-normal [&_b]:text-fg">{headline}</span>
        <span className="shrink-0 text-faint">+{Math.max(0, jobs.length - 2)}</span>
        <ChevronDown
          size={13}
          aria-hidden
          className={`shrink-0 transition-transform duration-300 ease-out-strong ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id={panelId}
        className={`grid transition-[grid-template-rows] duration-[420ms] ease-out-strong motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
        aria-hidden={!open}
      >
        <div className="min-h-0 overflow-hidden">
          <ol
            className={`pt-3 transition-[opacity,translate] duration-300 ease-out-strong motion-reduce:transition-none ${
              open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1.5"
            }`}
          >
            {jobs.map((job, i) => (
              <li key={job.key} className="flex gap-3">
                <div className="flex w-9 shrink-0 flex-col items-center">
                  <Logo logo={job.logo} size="md" />
                  {i < jobs.length - 1 && (
                    <span aria-hidden className="my-1.5 w-0 flex-1 border-l-[1.5px] border-dotted border-faint" />
                  )}
                </div>
                <div className="min-w-0 pb-4 leading-snug">
                  <p className="text-[14.5px] font-semibold">{job.role}</p>
                  <p className="text-[13.5px] text-muted">
                    <span className="text-fg/80">{job.company}</span>
                    {job.meta && <> · {job.meta}</>}
                  </p>
                  <p className="text-[13.5px] text-muted tabular-nums">{job.period}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
