import { getTranslations } from "next-intl/server";
import { formatShortDate, getBlogPosts, type PostLocale } from "@/lib/posts";
import { routing } from "@/i18n/routing";
import { SpotlightRow, RowArrow } from "@/components/spotlight/row";
import { MetaText } from "@/components/ui/meta-text";

const CATEGORIES = ["dev", "travel"] as const;

function blogHref(slug: string, locale: PostLocale) {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return `${prefix}/blog/${slug}`;
}

/** Posts grouped like the home's writing tree: one folder per category. */
export async function BlogPosts({ locale }: { locale: PostLocale }) {
  const posts = getBlogPosts(locale);
  const t = await getTranslations({ locale, namespace: "blog" });
  const tHome = await getTranslations({ locale, namespace: "home" });

  const groups = CATEGORIES.map((category) => ({
    category,
    posts: posts.filter((post) => post.metadata.category === category),
  })).filter((group) => group.posts.length > 0);

  return (
    <div className="flex flex-col gap-10">
      {groups.map((group) => (
        <section key={group.category} aria-labelledby={`blog-${group.category}`}>
          <h2 id={`blog-${group.category}`} className="mb-2 flex items-baseline gap-2 font-mono text-[13px] text-muted">
            {tHome(`writing.folders.${group.category}`)}/
            <span className="text-[12px] text-faint tabular-nums">{group.posts.length}</span>
          </h2>
          <ul className="-mx-3 flex flex-col">
            {group.posts.map((post) => (
              <li key={post.slug}>
                <SpotlightRow
                  href={blogHref(post.slug, locale)}
                  className="flex-row items-baseline justify-between gap-6"
                >
                  <span className="min-w-0">
                    <span lang={post.locale} className="block text-pretty text-[14.5px] font-medium leading-snug">
                      {post.metadata.title}
                      {/* Out of flow, so it never adds a line to a title that fills its last one */}
                      <span className="absolute ml-1.5">
                        <RowArrow />
                      </span>
                    </span>
                    <span lang={post.locale} className="mt-1 line-clamp-2 text-pretty text-[13.5px] text-muted">
                      {post.metadata.summary}
                    </span>
                    <span className="mt-1.5 block text-[12.5px] text-faint tabular-nums">
                      {[
                        !post.metadata.published && t("draft"),
                        t("readingTime", { minutes: post.readingMinutes }),
                        post.isFallback && t("fallbackLanguage", { locale: post.locale }),
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                  <MetaText as="time" dateTime={post.metadata.publishedAt} nowrap className="font-mono text-[12px]">
                    {formatShortDate(post.metadata.publishedAt, locale)}
                  </MetaText>
                </SpotlightRow>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
