import Link from "next/link";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-black/5 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          {site.name.toLowerCase()}
          <span className="text-accent">.</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/doctors" className="text-muted hover:text-foreground">
            Врачам
          </Link>
          <Link
            href="/quiz"
            className="rounded-full bg-foreground px-4 py-2 font-medium text-background hover:opacity-90"
          >
            Пройти тест
          </Link>
        </nav>
      </div>
    </header>
  );
}
