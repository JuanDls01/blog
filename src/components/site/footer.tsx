import { getLocale, getTranslations } from "next-intl/server";
import { SoundToggle } from "@/components/sound/sound";
import { LocalTime } from "./local-time";

export default async function Footer() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "footer" });

  return (
    <footer className="mt-18 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 pb-24 text-[13px] text-faint">
      <span>
        {t.rich("time", { time: () => <LocalTime locale={locale} /> })}
      </span>
      <SoundToggle onLabel={t("soundOn")} offLabel={t("soundOff")} />
    </footer>
  );
}
