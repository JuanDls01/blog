"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight, Folder, FolderOpen } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cue } from "@/components/sound/sound";

export type WritingPost = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  status?: { label: string; tone: "new" | "draft" };
};

export type WritingFolder = {
  key: string;
  name: string;
  posts: WritingPost[];
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const MAX_PER_FOLDER = 4;

/** system-design-interviews → system_design_interviews */
function fileName(slug: string) {
  return slug.replace(/-/g, "_");
}

/**
 * One child in the tree, with its connector drawn like `├─` or, for the last
 * child, `└─`, so the line ends where the list ends. The vertical runs through
 * the parent icon's centre (7.5px); rows are 32px, so the elbow sits at 16px.
 */
export function Branch({ last, children }: { last: boolean; children: React.ReactNode }) {
  return (
    <li className="relative pl-[22px]">
      <span aria-hidden className={`absolute left-[7px] top-0 w-px bg-line ${last ? "h-4" : "h-full"}`} />
      <span aria-hidden className="absolute left-[7px] top-4 h-px w-[9px] bg-line" />
      {children}
    </li>
  );
}

/**
 * Collapsible tree node. Children indent by one icon column (22px) and a
 * guide line runs through the parent icon's centre (7.5px). Height animates
 * with grid rows 0fr → 1fr; the margin preview must overflow the rows, so
 * clipping only applies while the node is moving or closed, and a closed
 * node's contents leave the tab order.
 */
function Node({
  label,
  count,
  defaultOpen,
  items,
}: {
  label: string;
  count?: number;
  defaultOpen: boolean;
  items: { key: string; node: React.ReactNode }[];
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [settled, setSettled] = useState(true);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (panelRef.current) panelRef.current.inert = !open;
  }, [open]);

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
        className="group flex h-8 w-full items-center gap-[7px] text-left font-mono text-[13.5px]"
      >
        <Icon
          size={15}
          strokeWidth={1.75}
          aria-hidden
          className="shrink-0 text-muted transition-colors duration-150 group-hover:text-fg"
        />
        <span className="text-fg/90 transition-colors duration-150 group-hover:text-fg">{label}</span>
        {count !== undefined && <span className="text-[12px] text-faint">{count}</span>}
        <ChevronRight
          size={13}
          aria-hidden
          className="text-faint opacity-0 transition-[opacity,rotate] duration-200 group-hover:opacity-100"
          style={{ rotate: open ? "90deg" : "0deg", transitionTimingFunction: EASE }}
        />
      </button>
      <div
        ref={panelRef}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget) setSettled(true);
        }}
        className="grid grid-cols-[minmax(0,1fr)] motion-reduce:!transition-none"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: `grid-template-rows ${open ? 360 : 260}ms ${EASE}`,
        }}
      >
        <div className={`min-h-0 ${open && settled ? "overflow-visible" : "overflow-hidden"}`}>
          <ul
            className="transition-opacity duration-200 motion-reduce:transition-none"
            style={{ opacity: open ? 1 : 0 }}
          >
            {items.map((item, i) => (
              <Branch key={item.key} last={i === items.length - 1}>
                {item.node}
              </Branch>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function File({ post }: { post: WritingPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      aria-label={post.title}
      className="group relative flex h-8 items-center gap-3 font-mono text-[13.5px]"
    >
      <span className="min-w-0 flex-1 truncate text-muted transition-colors duration-150 group-hover:text-fg group-focus-visible:text-fg">
        {fileName(post.slug)}
      </span>
      {post.status && (
        <span className={`shrink-0 text-[12px] ${post.status.tone === "new" ? "text-peach" : "text-faint"}`}>
          {post.status.label}
        </span>
      )}
      <span className="w-[52px] shrink-0 text-right text-[12px] text-faint tabular-nums">{post.date}</span>
      <Preview title={post.title} summary={post.summary} />
    </Link>
  );
}

/**
 * Plain-text preview in the empty margin beside the column, shown while the
 * row is hovered or focused. Only on screens wide enough to have that margin.
 */
function Preview({ title, summary }: { title: string; summary: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-[calc(100%+2.5rem)] top-1.5 hidden w-60 -translate-x-1 font-sans opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-opacity xl:block"
      style={{ transitionTimingFunction: EASE }}
    >
      <span className="block text-[14px] font-medium leading-snug text-fg">{title}</span>
      <span className="mt-1.5 line-clamp-4 block text-[13px] leading-relaxed text-muted">{summary}</span>
    </span>
  );
}

function More({ label }: { label: string }) {
  return (
    <Link
      href="/blog"
      className="flex h-8 items-center font-mono text-[13px] text-faint transition-colors duration-150 hover:text-fg"
    >
      {label}
    </Link>
  );
}

export function Writing({
  rootName,
  moreLabel,
  folders,
}: {
  rootName: string;
  moreLabel: string;
  folders: WritingFolder[];
}) {
  return (
    <Node
      label={rootName}
      defaultOpen
      items={folders.map((folder) => {
        const shown = folder.posts.slice(0, MAX_PER_FOLDER);
        const items = shown.map((post) => ({ key: post.slug, node: <File post={post} /> }));
        if (folder.posts.length > shown.length) {
          items.push({ key: "more", node: <More label={moreLabel} /> });
        }
        return {
          key: folder.key,
          node: <Node label={folder.name} count={folder.posts.length} defaultOpen items={items} />,
        };
      })}
    />
  );
}
