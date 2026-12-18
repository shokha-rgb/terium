import Link from "next/link";
import { site } from "@/lib/site";
import type { Dict } from "@/i18n";
import { DoctorAreaOnly } from "./doctor-only";

export function Footer({ t }: { t: Dict }) {
  return (
    <footer className="border-t border-black/5 bg-soft/60">
      <div className="mx-auto grid max-w-5xl gap-6 px-5 py-10 text-sm text-muted sm:grid-cols-3">
        <div>
          <div className="font-semibold text-foreground">{site.name}</div>
          <p className="mt-2">{t.tagline}</p>
        </div>
        <div className="flex flex-col">
          <Link className="py-2" href={`${t.prefix}/quiz`}>{t.footer.quiz}</Link>
          <DoctorAreaOnly>
            <Link className="py-2" href={`${t.prefix}/doctors`}>{t.footer.doctors}</Link>
            <Link className="py-2" href={`${t.prefix}/demo`}>{t.footer.demo}</Link>
          </DoctorAreaOnly>
          <Link className="py-2" href={`${t.prefix}/privacy`}>{t.footer.privacy}</Link>
        </div>
        <div className="flex flex-col">
          <a className="py-2" href={site.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a className="py-2" href={site.tiktok} target="_blank" rel="noopener noreferrer">
            TikTok
          </a>
          <a className="py-2" href={site.waitlistUrl} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
        </div>
      </div>
      <p className="mx-auto max-w-5xl px-5 pb-8 text-xs text-muted">{t.footer.disclaimer}</p>
    </footer>
  );
}
