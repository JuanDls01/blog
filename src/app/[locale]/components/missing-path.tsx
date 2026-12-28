"use client";

import { FolderOpen } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Branch } from "./writing";

function readablePath(pathname: string) {
  const path = pathname.replace(/^\//, "");
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

/** The site as a small tree, with the requested path as its missing file. */
export function MissingPath() {
  const t = useTranslations("nav");
  const tNotFound = useTranslations("notFound");
  const path = readablePath(usePathname());

  return (
    <div className="font-mono text-[13.5px]">
      <Link href="/" className="group flex h-8 w-fit items-center gap-[7px]">
        <FolderOpen
          size={15}
          strokeWidth={1.75}
          aria-hidden
          className="shrink-0 text-muted transition-colors duration-150 group-hover:text-fg"
        />
        <span className="lowercase">{t("home")}</span>
      </Link>
      <ul>
        {(["work", "blog", "setup"] as const).map((key) => (
          <Branch key={key} last={false}>
            <Link
              href={`/${key}`}
              className="flex h-8 w-fit items-center lowercase text-muted transition-colors duration-150 hover:text-fg"
            >
              {t(key)}
            </Link>
          </Branch>
        ))}
        <Branch last>
          <span className="flex h-8 items-center gap-3">
            <span className="min-w-0 truncate text-muted line-through decoration-faint">{path}</span>
            <span className="ml-auto shrink-0 text-[12px] text-peach">{tNotFound("missing")}</span>
          </span>
        </Branch>
      </ul>
    </div>
  );
}
