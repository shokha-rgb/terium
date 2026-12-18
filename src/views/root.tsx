import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getDict, type Lang } from "@/i18n";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f7f6",
};

export function rootMetadata(lang: Lang): Metadata {
  const t = getDict(lang);
  return {
    title: t.meta.title,
    description: t.meta.description,
    metadataBase: new URL(`https://${site.domain}`),
    alternates: { languages: { ru: "/", kk: "/kk" } },
    openGraph: {
      title: t.meta.title,
      description: t.meta.ogDescription,
      locale: t.meta.locale,
      type: "website",
    },
  };
}

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = getDict(lang);
  return (
    <html lang={t.htmlLang} className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col overflow-x-hidden font-sans">
        <Header t={t} />
        <main className="flex-1">{children}</main>
        <Footer t={t} />
      </body>
    </html>
  );
}
