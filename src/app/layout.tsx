import "./global.css";
import { Roboto, Roboto_Mono } from "next/font/google";
import { getLocale } from "next-intl/server";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
  display: "swap",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`dark ${roboto.variable} ${robotoMono.variable}`}
    >
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
