"use client";

import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LocaleSwitch } from "./locale-switch";

/**
 * Inner pages only: a way back home and the language switch. The home page
 * has neither bar nor header; its language switch sits next to the name.
 */
export function TopBar() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  if (pathname === "/") return null;

  return (
    <div className="mb-10 flex items-center justify-between">
      <Link
        href="/"
        className="-ml-1.5 inline-flex items-center gap-1.5 rounded-lg px-1.5 py-1 text-[13px] text-muted transition-colors duration-150 hover:text-fg"
      >
        <ArrowLeft size={14} strokeWidth={1.75} aria-hidden />
        {t("home")}
      </Link>
      <LocaleSwitch />
    </div>
  );
}
