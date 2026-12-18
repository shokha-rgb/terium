import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: `${site.name}: ${site.tagline}`,
  description:
    "Покажи кожу дерматологу анонимно, без записи и очередей. Ответ врача в чате в течение 2 часов.",
  metadataBase: new URL(`https://${site.domain}`),
  openGraph: {
    title: `${site.name}: ${site.tagline}`,
    description: "Анонимный чат с дерматологом. Акне, высыпания, пятна, уход.",
    locale: "ru_KZ",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
