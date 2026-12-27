export const experience = [
  {
    key: "shipperslab",
    company: "ShippersLab",
    url: "https://www.shipperslab.tech",
    start: "2026-09",
    end: null,
    employment: null,
    logo: { src: "/home/logos/shipperslab.svg", bg: "#fe5634", inset: "22%" },
  },
  {
    key: "coderhouse",
    company: "Coderhouse",
    url: "https://www.coderhouse.com",
    start: "2026-02",
    end: "2026-07",
    employment: null,
    logo: { src: "/home/logos/coderhouse.png", bg: "#ffffff", inset: "14%" },
  },
  {
    key: "geoactio",
    company: "GeoActio",
    url: "https://geoactio.com",
    start: "2025-07",
    end: null,
    employment: "freelance",
    logo: { src: "/home/logos/geoactio.png", bg: "#ffffff", inset: "14%" },
  },
  {
    key: "crombie",
    company: "Crombie",
    url: "https://crombie.dev",
    start: "2022-11",
    end: "2025-07",
    employment: null,
    logo: { src: "/home/logos/crombie.png", bg: "#ffffff", inset: "16%" },
  },
] as const;

export function orderedExperience() {
  return [...experience].sort((a, b) => Number(a.end !== null) - Number(b.end !== null) || b.start.localeCompare(a.start));
}

export function monthLabel(ym: string, locale: string) {
  const [year, month] = ym.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "es" ? "es-AR" : "en-US", {
    month: "short", year: "numeric", timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1))).replace(".", "");
}

export function experiencePeriod(job: { start: string; end: string | null }, locale: string, present: string) {
  return `${monthLabel(job.start, locale)} — ${job.end ? monthLabel(job.end, locale) : present}`;
}
