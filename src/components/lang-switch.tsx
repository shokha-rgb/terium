"use client";

import { usePathname } from "next/navigation";

export function LangSwitch({
  lang,
  label,
  title,
}: {
  lang: "ru" | "kk";
  label: string;
  title: string;
}) {
  const path = usePathname() || "/";
  const href =
    lang === "kk"
      ? path.replace(/^\/kk(?=\/|$)/, "") || "/"
      : `/kk${path === "/" ? "" : path}`;
  return (
    // Plain <a>: the two languages use different root layouts, so this is a full page load anyway.
    <a
      href={href}
      title={title}
      hrefLang={lang === "kk" ? "ru" : "kk"}
      className="inline-flex min-h-10 items-center rounded-full border border-black/10 px-3 text-xs font-semibold tracking-wide text-muted hover:border-black/25 hover:text-foreground"
    >
      {label}
    </a>
  );
}
