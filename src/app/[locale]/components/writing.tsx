"use client";

import { useId, useState } from "react";
import { Folder, FolderOpen } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cue } from "@/components/sound/sound";

export type WritingPost = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  badge?: string;
};

export type WritingFolder = {
  key: string;
  name: string;
  posts: WritingPost[];
};

function FolderGroup({ folder, defaultOpen }: { folder: WritingFolder; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  // The peek card must overflow the rows, but the collapse needs clipping:
  // only let it spill once the expand transition has finished. Once a
  // collapse finishes, the links go invisible so Tab skips them.
  const [settled, setSettled] = useState(defaultOpen);
  const panelId = useId();

  const toggle = () => {
    cue(open ? "close" : "open");
    setSettled(false);
    setOpen(!open);
  };

  const Icon = open ? FolderOpen : Folder;

  return (
    <div>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="-mx-1 flex w-full items-center gap-2 rounded-md px-1 py-1.5 text-left font-mono text-[13px] transition-colors duration-150 hover:text-fg"
      >
        <Icon size={15} strokeWidth={1.75} aria-hidden className="text-muted" />
        {folder.name}
        <span className="text-[11.5px] text-faint">{folder.posts.length}</span>
      </button>

      <div
        id={panelId}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget) setSettled(true);
        }}
        className={`grid transition-[grid-template-rows] duration-[420ms] ease-out-strong motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className={`min-h-0 ${open && settled ? "overflow-visible" : "overflow-hidden"}`}>
          <ul
            className={`ml-[7px] border-l border-line pb-2 pt-0.5 transition-[opacity,translate] duration-300 ease-out-strong motion-reduce:transition-none ${
              open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1.5"
            } ${!open && settled ? "invisible" : ""}`}
          >
            {folder.posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group relative flex items-center gap-2.5 rounded-lg py-1.5 transition-colors duration-150 hover:bg-surface"
                >
                  <span aria-hidden className="h-px w-3 shrink-0 bg-line" />
                  <span className="min-w-0 flex-1 truncate text-[14.5px]">{post.title}</span>
                  {post.badge && (
                    <span className="rounded-[5px] bg-peach/15 px-1.5 py-px text-[10.5px] font-medium uppercase tracking-wide text-peach">
                      {post.badge}
                    </span>
                  )}
                  <span className="shrink-0 font-mono text-[11.5px] text-muted tabular-nums">{post.date}</span>
                  <PeekThumb />
                  <PeekCard title={post.title} summary={post.summary} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function PeekThumb() {
  return (
    <span
      aria-hidden
      className="flex size-[34px] shrink-0 flex-col gap-[3px] rounded-lg border border-line bg-surface px-2 py-[7px] transition-opacity duration-150 group-hover:opacity-0"
    >
      <span className="h-0.5 w-2.5 rounded-full bg-faint" />
      <span className="h-0.5 rounded-full bg-line" />
      <span className="h-0.5 rounded-full bg-line" />
      <span className="h-0.5 w-3 rounded-full bg-line" />
    </span>
  );
}

/** Grows out of the thumbnail on hover, like a note being pulled out. */
function PeekCard({ title, summary }: { title: string; summary: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute right-0 top-1/2 z-10 hidden w-56 origin-right -translate-y-1/2 scale-[0.16] rounded-2xl border border-line bg-bg p-1.5 opacity-0 shadow-[0_18px_50px_rgba(0,0,0,0.25)] transition-[scale,opacity] duration-[380ms] ease-out-strong group-hover:scale-100 group-hover:opacity-100 motion-reduce:transition-opacity sm:block dark:shadow-[0_18px_50px_rgba(0,0,0,0.5)]"
    >
      <span className="block rounded-[11px] border border-line bg-surface px-3.5 pb-3.5 pt-3">
        <span className="block font-serif text-[17px] leading-tight text-fg">{title}</span>
        <span className="mt-2 block h-[74px] overflow-hidden text-[12px] leading-relaxed text-muted [mask-image:linear-gradient(#000_55%,transparent)]">
          {summary}
        </span>
      </span>
    </span>
  );
}

export function Writing({ folders }: { folders: WritingFolder[] }) {
  return (
    <div className="flex flex-col">
      {folders.map((folder) => (
        <FolderGroup key={folder.key} folder={folder} defaultOpen />
      ))}
    </div>
  );
}
