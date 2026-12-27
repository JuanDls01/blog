"use client";

import { useEffect, useState } from "react";

const TIME_ZONE = "America/Argentina/Buenos_Aires";

function format(locale: string) {
  return new Intl.DateTimeFormat(locale === "es" ? "es-AR" : "en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  }).format(new Date());
}

/** Juani's local time, refreshed every 30 s. Renders nothing until mounted. */
export function LocalTime({ locale }: { locale: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(format(locale));
    const id = setInterval(() => setTime(format(locale)), 30_000);
    return () => clearInterval(id);
  }, [locale]);

  return (
    <time className="font-mono tabular-nums text-fg" suppressHydrationWarning>
      {time ?? "--:--"}
    </time>
  );
}
