import { redirect } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function CvPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  redirect(getPathname({ href: "/cv/download", locale }));
}
