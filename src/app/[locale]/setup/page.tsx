import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { canonicalUrl, languageAlternates } from "@/lib/site";
import { setup, type SetupKey } from "@/lib/setup";
import { PageTitle } from "@/components/ui/page-title";
import { SetupFigure, type FigureItem } from "./components/figure";

type Props = { params: { locale: string } };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "setup" });

  return {
    title: t("title"),
    description: t("intro"),
    alternates: {
      canonical: canonicalUrl("/setup", locale),
      languages: languageAlternates("/setup"),
    },
  };
}

export default async function SetupPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "setup" });

  const items = Object.fromEntries(
    (Object.keys(setup) as SetupKey[]).map((key) => {
      const { name, spec, url } = setup[key];
      return [key, { kind: t(`parts.${key}`), name, spec: spec?.[locale as "es" | "en"], url }];
    }),
  ) as Record<SetupKey, FigureItem>;

  return (
    <section className="reveal">
      <PageTitle>{t("title")}</PageTitle>
      <p className="mt-3 text-muted">{t("intro")} {t("hint")}</p>
      <div className="mt-8">
        <SetupFigure
          items={items}
          labels={{ figure: t("figure"), link: t("link"), newTab: t("newTab") }}
        />
      </div>
    </section>
  );
}
