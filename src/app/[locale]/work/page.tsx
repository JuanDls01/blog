import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { canonicalUrl, languageAlternates } from "@/lib/site";
import { orderedExperience, experiencePeriod } from "@/lib/experience";
import { Kicker } from "@/components/ui/kicker";
import { CompanyLogo } from "@/components/ui/company-logo";
import { MetaText } from "@/components/ui/meta-text";
import { PageTitle } from "@/components/ui/page-title";

const positionsByJob: Record<string, string[]> = {
  shipperslab: ["shipperslabFde"],
  geoactio: ["geoactioFrontend"],
  crombie: ["crombieAiLead", "crombiePuma", "crombieInstructor", "crombieSsrFullstack", "crombieJrFullstack"],
};

/** One role inside a company: its title and what was done there. */
function Role({ role, highlights }: { role: string; highlights: string[] }) {
  return (
    <li>
      <p className="text-[14.5px] font-medium">{role}</p>
      {highlights.length > 0 && (
        <ul className="mt-2 flex flex-col gap-1.5">
          {highlights.map((highlight) => (
            <li
              key={highlight}
              className="relative pl-4 text-[13.5px] text-muted before:absolute before:left-0 before:text-faint before:content-['—']"
            >
              {highlight}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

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
            <div className="mb-5 flex items-center gap-3 border-b border-line pb-4">
              <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden
                className="transition-opacity duration-150 hover:opacity-85"
              >
                <CompanyLogo logo={job.logo} className="size-9 rounded-[8px]" />
              </a>
              <div className="min-w-0 flex-1">
                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-medium text-fg transition-colors duration-150 hover:text-muted"
                >
                  {job.company}
                </a>
                <p className="text-[13px] text-muted">
                  {job.employment && `${tHome(`employment.${job.employment}`)} · `}
                  <span className="tabular-nums">{experiencePeriod(job, locale, tHome("present"))}</span>
                </p>
              </div>
            </div>
            <ul className="flex flex-col gap-6 sm:pl-12">
              {positionsByJob[job.key] ? (
                positionsByJob[job.key].map((position) => (
                  <Role
                    key={position}
                    role={t(`positions.${position}.role`)}
                    highlights={t.raw(`positions.${position}.highlights`) as string[]}
                  />
                ))
              ) : (
                <Role role={tHome(`jobs.${job.key}.role`)} highlights={[]} />
              )}
            </ul>
          </div>
        ))}

        {/* No logo asset for CAGSA: a quiet monogram keeps the row in the same rhythm */}
        <div>
          <div className="mb-5 flex items-center gap-3 border-b border-line pb-4">
            <span
              aria-hidden
              className="flex size-9 shrink-0 items-center justify-center rounded-[8px] border border-line text-[13px] font-medium text-muted"
            >
              C
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-medium text-fg">CAGSA</p>
              <p className="text-[13px] text-muted">
                {t("internship")} ·{" "}
                <span className="tabular-nums">
                  {experiencePeriod({ start: "2021-01", end: "2021-12" }, locale, tHome("present"))}
                </span>
              </p>
            </div>
          </div>
          <ul className="flex flex-col gap-6 sm:pl-12">
            <Role
              role={t("positions.cagsaIntern.role")}
              highlights={t.raw("positions.cagsaIntern.highlights") as string[]}
            />
          </ul>
        </div>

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
