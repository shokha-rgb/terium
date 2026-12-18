import type { Dict } from "@/i18n";

export function PrivacyView({ t }: { t: Dict }) {
  return (
    <section className="mx-auto max-w-2xl px-5 py-12 md:py-16">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t.privacy.title}</h1>
      <div className="mt-6 space-y-4 text-muted">
        {t.privacy.p.map((x) => (
          <p key={x}>{x}</p>
        ))}
      </div>
    </section>
  );
}
