import type { Metadata } from "next";
import Image from "next/image";
import { Download, Github, Linkedin, Mail, X } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { canonicalUrl, languageAlternates } from "@/lib/site";
import { getBlogPosts, type PostLocale } from "@/lib/posts";
import { gallery } from "@/lib/gallery";
import { Kicker } from "@/components/ui/kicker";
import { PageTitle } from "@/components/ui/page-title";
import { AsciiBanner } from "./components/ascii-banner";
import { Experience, type Job } from "./components/experience";
import { Writing, type WritingFolder } from "./components/writing";
import { Polaroids } from "./components/polaroids";
import { LocaleSwitch } from "@/components/navigation/locale-switch";
import avatar from "../../../public/home/avatar.webp";

// Job durations and the "new" badge depend on today's date
export const revalidate = 86400;

export function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Metadata {
  return {
    alternates: {
      canonical: canonicalUrl("/", locale),
      languages: languageAlternates("/"),
    },
  };
}

const socials = [
  { label: "X", href: "https://x.com/JuanDls01", icon: X },
  { label: "GitHub", href: "https://github.com/JuanDls01/", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/juanidlsdev/", icon: Linkedin },
  { label: "Email", href: "mailto:juanignaciodelossantos01@gmail.com", icon: Mail },
];

// Newest first; overlapping roles are fine (Coderhouse ran alongside GeoActio)
const jobsMeta = [
  {
    key: "shipperslab",
    company: "ShippersLab",
    url: "https://www.shipperslab.tech",
    start: "2026-09",
    end: null,
    logo: { src: "/home/logos/shipperslab.svg", bg: "#fe5634", inset: "22%" },
  },
  {
    key: "coderhouse",
    company: "Coderhouse",
    url: "https://www.coderhouse.com",
    start: "2026-02",
    end: "2026-07",
    logo: { src: "/home/logos/coderhouse.png", bg: "#ffffff", inset: "14%" },
  },
  {
    key: "geoactio",
    company: "GeoActio",
    url: "https://geoactio.com",
    start: "2025-07",
    end: null,
    logo: { src: "/home/logos/geoactio.png", bg: "#ffffff", inset: "14%" },
  },
  {
    key: "crombie",
    company: "Crombie",
    url: "https://crombie.dev",
    start: "2022-11",
    end: "2025-07",
    logo: { src: "/home/logos/crombie.png", bg: "#ffffff", inset: "16%" },
  },
] as const;

const NEW_POST_DAYS = 45;

function monthLabel(ym: string, locale: string) {
  const [y, m] = ym.split("-").map(Number);
  const month = new Date(y, m - 1, 1)
    .toLocaleDateString(locale === "es" ? "es-AR" : "en-US", { month: "short" })
    .replace(".", "")
    .replace(/^sept$/, "sep");
  return `${month} ${y}`;
}

/** Inclusive month count, LinkedIn-style: Feb–Jul is 6 months. */
function monthsBetween(start: string, end: string | null) {
  const [sy, sm] = start.split("-").map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  return (ey - sy) * 12 + (em - sm) + 1;
}

function shortDate(date: string, locale: string) {
  const d = new Date(`${date}T00:00:00`);
  const month = d
    .toLocaleDateString(locale === "es" ? "es-AR" : "en-US", { month: "short" })
    .replace(".", "")
    .replace(/^sept$/, "sep");
  return `${month} '${String(d.getFullYear()).slice(2)}`;
}

export default async function Page({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "home" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const cvHref = getPathname({ href: "/cv/download", locale });

  const jobs: Job[] = jobsMeta.map((job) => {
    const total = monthsBetween(job.start, job.end);
    const years = Math.floor(total / 12);
    const months = total % 12;
    const duration = [
      years > 0 && t("duration.years", { count: years }),
      months > 0 && t("duration.months", { count: months }),
    ]
      .filter(Boolean)
      .join(" ");
    const range = `${monthLabel(job.start, locale)} — ${job.end ? monthLabel(job.end, locale) : t("present")}`;
    return {
      key: job.key,
      company: job.company,
      url: job.url,
      role: t(`jobs.${job.key}.role`),
      meta: t(`jobs.${job.key}.meta`),
      period: `${range} · ${duration}`,
      logo: job.logo,
    };
  });

  const posts = getBlogPosts(locale as PostLocale);
  const now = Date.now();
  const folders: WritingFolder[] = (["dev", "travel"] as const)
    .map((category) => ({
      key: category,
      name: t(`writing.folders.${category}`),
      posts: posts
        .filter((post) => post.metadata.category === category)
        .map((post) => {
          const ageDays = (now - new Date(post.metadata.publishedAt).getTime()) / 86_400_000;
          return {
            slug: post.slug,
            title: post.metadata.title,
            summary: post.metadata.summary,
            date: shortDate(post.metadata.publishedAt, locale),
            status: !post.metadata.published
              ? { label: t("writing.draft"), tone: "draft" as const }
              : ageDays <= NEW_POST_DAYS
                ? { label: t("writing.new"), tone: "new" as const }
                : undefined,
          };
        }),
    }))
    .filter((folder) => folder.posts.length > 0);

  return (
    <>
      <div className="-mt-10">
        <AsciiBanner src="/home/clouds.webp" />
      </div>

      <section className="relative -mt-12">
        <div className="reveal relative w-fit">
          <Image
            src={avatar}
            width={80}
            height={80}
            quality={95}
            alt="Juani De los Santos"
            className="size-20 rounded-full border-[3px] border-bg object-cover"
            priority
          />
          <span
            role="img"
            aria-label={t("availableStatus")}
            className="absolute bottom-[5px] right-[5px] flex size-3.5"
          >
            <span aria-hidden className="ripple absolute inset-0 rounded-full bg-green-500/40 dark:bg-green-400/40" />
            <span aria-hidden className="relative size-full rounded-full border-2 border-bg bg-green-500 dark:bg-green-400" />
          </span>
        </div>

        <div className="reveal reveal-1 mt-3">
          <div className="flex items-center justify-between gap-4">
            <PageTitle className="leading-tight">Juani De los Santos</PageTitle>
            <LocaleSwitch />
          </div>
          <div className="mt-1">
            <Experience
              headline={t.rich("headline", { b: (chunks) => <b>{chunks}</b> })}
              jobs={jobs}
              moreLabel={t("seeFullExperience")}
            />
          </div>
        </div>

        <p className="reveal reveal-2 mt-4 text-muted [&_strong]:font-medium [&_strong]:text-fg">
          {t.rich("bio", { strong: (chunks) => <strong>{chunks}</strong> })}
        </p>

        <div className="reveal reveal-2 mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex items-center gap-1.5 text-muted transition-colors duration-150 hover:text-fg"
            >
              <Icon size={13} strokeWidth={1.75} aria-hidden />
              {label}
            </a>
          ))}
          <a
            href={cvHref}
            className="inline-flex items-center gap-1.5 text-muted transition-colors duration-150 hover:text-fg"
          >
            <Download size={13} strokeWidth={1.75} aria-hidden />
            {tNav("downloadCv")}
          </a>
        </div>
      </section>

      {folders.length > 0 && (
        <section aria-label={t("writing.root")} className="reveal reveal-3 mt-12">
          <Writing rootName={t("writing.root")} moreLabel={t("writing.more")} folders={folders} />
        </section>
      )}

      {gallery.length > 0 && (
        <section className="reveal reveal-4 mt-14">
          <Kicker className="mb-4">{t("sections.gallery")}</Kicker>
          <div className="sm:-mx-10">
            <Polaroids photos={gallery} locale={locale as PostLocale} />
          </div>
        </section>
      )}
    </>
  );
}
