import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-sand/60">
      <div className="mx-auto grid max-w-5xl gap-6 px-5 py-10 text-sm text-muted sm:grid-cols-3">
        <div>
          <div className="font-semibold text-foreground">{site.name}</div>
          <p className="mt-2">{site.tagline}</p>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/quiz">Тест кожи</Link>
          <Link href="/doctors">Для врачей</Link>
          <Link href="/privacy">Конфиденциальность</Link>
        </div>
        <div className="flex flex-col gap-2">
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={site.tiktok} target="_blank" rel="noopener noreferrer">
            TikTok
          </a>
        </div>
      </div>
      <p className="mx-auto max-w-5xl px-5 pb-8 text-xs text-muted">
        Консультации в чате не заменяют очный приём врача. При угрозе жизни
        звоните 103. Медицинские услуги оказывает лицензированная
        клиника-партнёр.
      </p>
    </footer>
  );
}
