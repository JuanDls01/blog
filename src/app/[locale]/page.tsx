import type { Metadata } from "next";
import Image from "next/image";
import { Download, Github, Linkedin, Mail, Monitor } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { Tooltip } from "@/components/ui/tooltip";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getPathname, Link } from "@/i18n/navigation";
import { canonicalUrl, languageAlternates } from "@/lib/site";
import { formatShortDate, getBlogPosts, type PostLocale } from "@/lib/posts";
import { gallery } from "@/lib/gallery";
import { orderedExperience, experiencePeriod } from "@/lib/experience";
import { Kicker } from "@/components/ui/kicker";
import { PageTitle } from "@/components/ui/page-title";
import { AsciiBanner } from "./components/ascii-banner";
import { Experience, type Job } from "./components/experience";
import { Writing, type WritingFolder } from "./components/writing";
import { FilmStrip } from "./components/film-strip";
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
  { label: "GitHub", href: "https://github.com/JuanDls01/", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/juanidlsdev/", icon: Linkedin },
  { label: "Email", href: "mailto:juanignaciodelossantos01@gmail.com", icon: Mail },
  { label: "X", href: "https://x.com/JuanDls01", icon: FaXTwitter },
];

const NEW_POST_DAYS = 45;

export default async function Page({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "home" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const cvHref = getPathname({ href: "/cv/download", locale });

  const jobs: Job[] = orderedExperience().map((job) => ({
    ...job,
    role: t(`jobs.${job.key}.role`),
    summary: t(`jobs.${job.key}.summary`),
    employment: job.employment ? t(`employment.${job.employment}`) : null,
    period: experiencePeriod(job, locale, t("present")),
  }));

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
            date: formatShortDate(post.metadata.publishedAt, locale),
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
              connector={t("headlineConnector")}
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
            <Tooltip key={label} content={label}>
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex items-center gap-1.5 text-muted transition-colors duration-150 hover:text-fg"
              >
                <Icon size={13} strokeWidth={1.75} aria-hidden />
                {label}
              </a>
            </Tooltip>
          ))}
          <Tooltip content={tNav("downloadCvTooltip")}>
            <a
              href={cvHref}
              className="inline-flex items-center gap-1.5 text-muted transition-colors duration-150 hover:text-fg"
            >
              <Download size={13} strokeWidth={1.75} aria-hidden />
              {tNav("downloadCv")}
            </a>
          </Tooltip>
        </div>
      </section>

      <div className="reveal reveal-3 mt-12">
        {folders.length > 0 && (
          <section aria-label={t("writing.root")}>
            <Writing rootName={t("writing.root")} moreLabel={t("writing.more")} folders={folders} />
          </section>
        )}
        <Link
          href="/setup"
          className="group flex h-8 items-center gap-[7px] font-mono text-[13.5px] lowercase"
        >
          <Monitor
            size={15}
            strokeWidth={1.75}
            aria-hidden
            className="shrink-0 text-muted transition-colors duration-150 group-hover:text-fg"
          />
          <span className="text-fg/90 transition-colors duration-150 group-hover:text-fg">{tNav("setup")}</span>
        </Link>
      </div>

      {gallery.length > 0 && (
        <section className="reveal reveal-4 mt-14">
          <Kicker className="mb-4">{t("sections.gallery")}</Kicker>
          <FilmStrip
            photos={gallery.slice(0, 12).map((photo) => ({
              src: photo.src,
              alt: photo.alt[locale as PostLocale],
              caption: photo.caption[locale as PostLocale],
              date: formatShortDate(photo.date, locale),
              position: photo.position,
            }))}
          />
        </section>
      )}
    </>
  );
}
