import Link from "next/link";
import { getDemoDict } from "@/i18n/demo";

export function DemoHub({ lang, prefix }: { lang: "ru" | "kk"; prefix: string }) {
  const d = getDemoDict(lang);
  const cards = [
    { href: `${prefix}/demo/patient`, title: d.hub.patient, text: d.hub.patientText, icon: "💬" },
    { href: `${prefix}/demo/doctor`, title: d.hub.doctor, text: d.hub.doctorText, icon: "🩺" },
  ];
  return (
    <section className="mx-auto max-w-3xl px-5 py-10 md:py-20">
      <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900">{d.banner}</span>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{d.hub.title}</h1>
      <p className="mt-3 text-lg text-muted">{d.hub.lead}</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group rounded-3xl bg-white p-6 ring-1 ring-black/5 transition hover:ring-accent/40"
          >
            <div className="text-3xl">{c.icon}</div>
            <div className="mt-4 flex items-center justify-between gap-2 text-xl font-semibold">
              {c.title}
              <span className="text-accent transition group-hover:translate-x-1">→</span>
            </div>
            <p className="mt-2 text-muted">{c.text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
