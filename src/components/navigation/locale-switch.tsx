"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function LocaleSwitch() {
  const pathname = usePathname();
  const locale = useLocale();

  // -mr-1.5 cancels the last link's padding so "ES" lines up with the column's right edge
  return (
    <div className="-mr-1.5 flex items-center text-[12.5px] tabular-nums">
      {routing.locales.map((loc, i) => (
        <span key={loc} className="flex items-center">
          {i > 0 && <span className="px-0.5 text-faint">·</span>}
          <Link
            href={pathname}
            locale={loc}
            aria-current={locale === loc ? "true" : undefined}
            className={`rounded-md px-1.5 py-1 uppercase transition-colors duration-150 ${
              locale === loc ? "font-medium text-fg" : "text-faint hover:text-fg"
            }`}
          >
            {loc}
          </Link>
        </span>
      ))}
    </div>
  );
}
