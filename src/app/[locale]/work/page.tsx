import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { canonicalUrl, languageAlternates } from "@/lib/site";
import { orderedExperience, experiencePeriod } from "@/lib/experience";
import { Kicker } from "@/components/ui/kicker";
import { MetaText } from "@/components/ui/meta-text";
import { PageTitle } from "@/components/ui/page-title";

const positionsByJob: Record<string, string[]> = {
  geoactio: ["geoactioFrontend"],
  crombie: ["crombieAiLead", "crombiePuma", "crombieInstructor", "crombieSsrFullstack", "crombieJrFullstack"],
};

const educationMeta = [
  {
    key: "unl",
    school: "Universidad Nacional del Litoral",
    period: "2017 — 2026",
  },
  { key: "henry", school: "Henry Bootcamp", period: "2022" },
];

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "work" });

  return {
    title: t("title"),
    description: t("intro"),
    alternates: {
      canonical: canonicalUrl("/work", locale),
      languages: languageAlternates("/work"),
    },
  };
}

const WorkPage = async ({
  params: { locale },
}: {
  params: { locale: string };
}) => {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "work" });
  const tHome = await getTranslations({ locale, namespace: "home" });

  return (
    <section className="reveal">
      <PageTitle>{t("title")}</PageTitle>
      <p className="text-muted mt-3">{t("intro")}</p>

      <div className="mt-10 flex flex-col gap-10">
        {orderedExperience().map((job) => (
          <div key={job.company}>
            <div className="flex items-baseline justify-between gap-4 pb-4 mb-4 border-b border-line">
              <Kicker>
                {job.company}
                {job.employment && ` · ${tHome(`employment.${job.employment}`)}`}
              </Kicker>
              <MetaText nowrap>{experiencePeriod(job, locale, tHome("present"))}</MetaText>
            </div>
            <ul className="flex flex-col gap-6">
              <li>
                <p className="text-[14.5px] font-medium">{tHome(`jobs.${job.key}.role`)}</p>
              </li>
              {(positionsByJob[job.key] ?? []).map((position) => (
                <li key={position}>
                  {position !== "geoactioFrontend" && (
                    <p className="text-[14.5px] font-medium">{t(`positions.${position}.role`)}</p>
                  )}
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {(
                      t.raw(`positions.${position}.highlights`) as string[]
                    ).map((highlight) => (
                      <li
                        key={highlight}
                        className="text-[13.5px] text-muted pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-faint"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {[
          {
            key: "cagsaIntern",
            title: "CAGSA",
            section: t("sections.previousExperience"),
            period: experiencePeriod({ start: "2021-01", end: "2022-01" }, locale, tHome("present")),
          },
        ].map((item) => (
          <div key={item.key}>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <Kicker>{item.section} · {item.title}</Kicker>
              {item.period && <MetaText nowrap>{item.period}</MetaText>}
            </div>
            <p className="text-[14.5px] font-medium">{t(`positions.${item.key}.role`)}</p>
            <ul className="mt-2 flex flex-col gap-1.5">
              {(t.raw(`positions.${item.key}.highlights`) as string[]).map((highlight) => (
                <li
                  key={highlight}
                  className="relative pl-4 text-[13.5px] text-muted before:absolute before:left-0 before:text-faint before:content-['—']"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <Kicker className="mb-4">{t("sections.education")}</Kicker>
          <ul className="flex flex-col gap-6">
            {educationMeta.map((item) => (
              <li key={item.key}>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[14.5px] font-medium">
                    {t(`education.${item.key}.degree`)} ·{" "}
                    <span className="text-muted font-normal">
                      {item.school}
                    </span>
                  </p>
                  <MetaText nowrap>{item.period}</MetaText>
                </div>
                <p className="text-[13.5px] text-muted mt-1">
                  {t(`education.${item.key}.note`)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WorkPage;
