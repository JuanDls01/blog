import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export const baseUrl = "https://juanidls.dev";

export function canonicalUrl(pathname: string, locale: string) {
  return `${baseUrl}${getPathname({ href: pathname, locale })}`;
}

export function languageAlternates(pathname: string) {
  return Object.fromEntries(
    routing.locales.map((locale) => [locale, canonicalUrl(pathname, locale)]),
  );
}
