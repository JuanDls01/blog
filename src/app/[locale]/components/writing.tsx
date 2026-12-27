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
  // The margin preview must overflow the rows, but the collapse needs clipping:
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
                  aria-label={post.title}
                  className="group relative flex items-center gap-2.5 rounded-lg py-1.5 pr-2 transition-colors duration-150 hover:bg-surface focus-visible:bg-surface"
                >
                  <span aria-hidden className="h-px w-3 shrink-0 bg-line" />
                  <span className="min-w-0 flex-1 truncate font-mono text-[13.5px] text-fg/90 transition-colors duration-150 group-hover:text-fg">
                    {fileName(post.slug)}
                  </span>
                  {post.badge && (
                    <span className="rounded-[5px] bg-peach/15 px-1.5 py-px text-[10.5px] font-medium uppercase tracking-wide text-peach">
                      {post.badge}
                    </span>
                  )}
                  <span className="shrink-0 font-mono text-[11.5px] text-muted tabular-nums">{post.date}</span>
                  <Preview title={post.title} summary={post.summary} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** system-design-interviews → system_design_interviews.mdx */
function fileName(slug: string) {
  return `${slug.replace(/-/g, "_")}.mdx`;
}

/**
 * Plain-text preview in the empty margin beside the column, shown while the
 * row is hovered or focused. Only on screens wide enough to have that margin.
 */
function Preview({ title, summary }: { title: string; summary: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-[calc(100%+2.5rem)] top-1.5 hidden w-60 -translate-x-1 opacity-0 transition-[opacity,translate] duration-300 ease-out-strong group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-opacity xl:block"
    >
      <span className="block text-[14px] font-medium leading-snug text-fg">{title}</span>
      <span className="mt-1.5 line-clamp-4 block text-[13px] leading-relaxed text-muted">{summary}</span>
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
