import { getTranslations } from "next-intl/server";
import { PageTitle } from "@/components/ui/page-title";
import { AsciiBanner } from "./components/ascii-banner";
import { MissingPath } from "./components/missing-path";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <>
      <AsciiBanner
        src="/home/clouds.webp"
        text="404"
        className="[mask-image:linear-gradient(transparent,#000_20%,#000_80%,transparent)]"
      />
      <section className="reveal mt-10">
        <PageTitle>{t("title")}</PageTitle>
        <p className="mt-2 text-muted">{t("description")}</p>
      </section>
      <div className="reveal reveal-1 mt-6">
        <MissingPath />
      </div>
    </>
  );
}
