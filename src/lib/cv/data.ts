import { getTranslations } from "next-intl/server";
import { orderedExperience, experiencePeriod } from "@/lib/experience";

export const identity = {
  firstName: "Juan Ignacio",
  lastName: "De los Santos",
  email: "juanignaciodelossantos01@gmail.com",
  phone: "+5493424621194",
  location: "CABA, Argentina",
  linkedin: "linkedin.com/in/juanidlsdev",
  portfolio: "juanidls.dev",
};

export const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "NestJS",
  "Python",
  "AWS",
  "GCP",
  "Docker",
  "PostgreSQL",
  "AI / LLM tooling",
  "Tailwind CSS",
  "Git",
];

export const educationMeta = [
  { key: "unl", school: "Universidad Nacional del Litoral", period: "2017 — 2026" },
  { key: "henry", school: "Henry Bootcamp", period: "2022" },
] as const;

export const languagesMeta = [{ key: "spanish" }, { key: "english" }] as const;

export const projectsMeta = [
  { key: "eventops", tags: ["Next.js", "Drizzle", "Postgres", "AWS"] },
  { key: "actioticket", tags: ["Next.js", "TypeScript", "MUI"] },
  { key: "aiCoe", tags: ["Vercel AI SDK", "Bedrock", "Langchain"] },
  { key: "puma", tags: ["Next.js", "Sanity", "GCP", "GA4"] },
] as const;

export async function getCvContent(locale: string) {
  const t = await getTranslations({ locale, namespace: "cv" });
  const tWork = await getTranslations({ locale, namespace: "work" });
  const tHome = await getTranslations({ locale, namespace: "home" });

  return {
    role: t("role"),
    sections: {
      profile: t("sections.profile"),
      experience: t("sections.experience"),
      projects: t("sections.projects"),
      skills: t("sections.skills"),
      education: t("sections.education"),
      languages: t("sections.languages"),
      contact: t("sections.contact"),
    },
    profileSummary: t("profileSummary"),
    experience: orderedExperience().map((job) => ({
      ...job,
      period: experiencePeriod(job, locale, t("present")),
      role: tHome(`jobs.${job.key}.role`),
      employment: job.employment ? tHome(`employment.${job.employment}`) : null,
      bullets: ["shipperslab", "geoactio", "crombie"].includes(job.key)
        ? t.raw(`experience.${job.key}.bullets`) as string[]
        : [],
    })),
    projects: projectsMeta.map((project) => ({
      ...project,
      title: t(`projects.${project.key}.title`),
      description: t(`projects.${project.key}.description`),
    })),
    education: educationMeta.map((item) => ({
      ...item,
      degree: tWork(`education.${item.key}.degree`),
    })),
    languages: languagesMeta.map((item) => ({
      ...item,
      name: t(`languages.${item.key}.name`),
      level: t(`languages.${item.key}.level`),
    })),
  };
}

export type CvContent = Awaited<ReturnType<typeof getCvContent>>;
