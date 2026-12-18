import Link from "next/link";
import { site } from "@/lib/site";
import type { Dict } from "@/i18n";
import { LangSwitch } from "./lang-switch";
import { DoctorAreaOnly } from "./doctor-only";

export function Header({ t }: { t: Dict }) {
  return (
    <header className="sticky top-0 z-20 border-b border-black/5 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:px-5">
        <Link href={t.prefix || "/"} className="-mx-1 shrink-0 px-1 py-2 text-lg font-semibold tracking-tight">
          {site.name.toLowerCase()}
          <span className="text-accent">.</span>
        </Link>
        <nav className="flex items-center gap-2 text-sm sm:gap-4">
          <DoctorAreaOnly>
            <Link
              href={`${t.prefix}/doctors`}
              className="hidden text-muted hover:text-foreground sm:inline"
            >
              {t.nav.doctors}
            </Link>
          </DoctorAreaOnly>
          <LangSwitch lang={t.lang} label={t.switchLabel} title={t.switchTitle} />
          <Link
            href={`${t.prefix}/quiz`}
            className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full bg-foreground px-4 font-medium text-background hover:opacity-90"
          >
            <span className="sm:hidden">{t.nav.quizShort}</span>
            <span className="hidden sm:inline">{t.nav.quiz}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
