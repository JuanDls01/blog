"use client";

import { cloneElement, useId, type ReactElement } from "react";

type TooltipChild = ReactElement<{ "aria-describedby"?: string }>;

export function Tooltip({ content, children }: { content: string; children: TooltipChild }) {
  const id = useId();
  const describedBy = [children.props["aria-describedby"], id].filter(Boolean).join(" ");

  return (
    <span className="group/tooltip relative inline-flex">
      {cloneElement(children, { "aria-describedby": describedBy })}
      <span
        id={id}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-max max-w-48 -translate-x-1/2 rounded-md border border-line bg-bg px-2 py-1 text-[12px] leading-tight text-fg opacity-0 shadow-sm transition-opacity duration-150 group-hover/tooltip:opacity-100 group-hover/tooltip:delay-300 group-has-[:focus-visible]/tooltip:opacity-100 group-has-[:focus-visible]/tooltip:delay-300 motion-reduce:transition-none"
      >
        {content}
      </span>
    </span>
  );
}
