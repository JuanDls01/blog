import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Footer from "./footer";
import { TopBar } from "@/components/navigation/top-bar";

export function SiteShell({
  skipToContentLabel,
  children,
}: {
  skipToContentLabel: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-[100] focus-visible:rounded-lg focus-visible:bg-fg focus-visible:px-3 focus-visible:py-2 focus-visible:text-sm focus-visible:font-medium focus-visible:text-bg"
      >
        {skipToContentLabel}
      </a>
      <main
        id="main-content"
        tabIndex={-1}
        className="max-w-170 w-full mx-auto px-6 pt-10 pb-10 flex-1 flex flex-col outline-none"
      >
        <TopBar />
        <div className="flex-1">{children}</div>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </main>
    </>
  );
}
