import Link from "next/link";
import { ChatMock } from "@/components/chat-mock";
import { site, tenge } from "@/lib/site";
import type { Dict } from "@/i18n";

export function HomeView({ t }: { t: Dict }) {
  const h = t.home;
  return (
    <>
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-5 pb-14 pt-10 md:grid-cols-2 md:gap-12 md:pb-16 md:pt-20">
        <div className="min-w-0">
          <p className="inline-block rounded-full bg-soft px-3 py-1 text-xs font-medium text-accent-dark">
            {h.badge}
          </p>
          <h1 className="mt-5 text-[2.1rem] font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl">
            {h.h1a} <span className="text-accent">{h.h1b}</span>
          </h1>
          <p className="mt-5 max-w-md text-base text-muted sm:text-lg">{h.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href={`${t.prefix}/quiz`}
              className="rounded-full bg-accent px-6 py-3.5 text-center font-medium text-white hover:bg-accent-dark"
            >
              {h.ctaQuiz}
            </Link>
            <a
              href={site.waitlistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-black/15 px-6 py-3.5 text-center font-medium hover:bg-soft"
            >
              {h.ctaWaitlist}
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">
            {h.firstPrice} {tenge(site.price)}
          </p>
        </div>
        <ChatMock t={t} />
      </section>

      <section className="bg-soft/60">
        <div className="mx-auto max-w-5xl px-5 py-14 md:py-16">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{h.howTitle}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
            {h.steps.map((s, i) => (
              <div key={s.title} className="rounded-3xl bg-white p-6">
                <div className="text-sm font-semibold text-accent">0{i + 1}</div>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 md:py-16">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{h.topicsTitle}</h2>
        <p className="mt-3 max-w-xl text-muted">{h.topicsLead}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {h.topics.map((x) => (
            <span key={x} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm">
              {x}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-14 md:pb-16">
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <div className="rounded-3xl bg-foreground p-6 text-background sm:p-8">
            <h3 className="text-xl font-semibold sm:text-2xl">{h.priceTitle}</h3>
            <div className="mt-4 text-4xl font-semibold sm:text-5xl">{tenge(site.price)}</div>
            <ul className="mt-6 space-y-2 text-background/80">
              {h.priceItems.map((x) => (
                <li key={x} className="flex gap-2">
                  <span aria-hidden>·</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-black/10 p-6 sm:p-8">
            <h3 className="text-xl font-semibold sm:text-2xl">{h.followTitle}</h3>
            <div className="mt-4 text-4xl font-semibold sm:text-5xl">{tenge(site.followUpPrice)}</div>
            <p className="mt-6 text-muted">{h.followText}</p>
          </div>
        </div>
      </section>

      <section className="bg-soft/60">
        <div className="mx-auto max-w-3xl px-5 py-14 md:py-16">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{h.faqTitle}</h2>
          <div className="mt-6 divide-y divide-black/10">
            {h.faq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-start py-4 justify-between gap-4 text-base font-medium sm:text-lg">
                  <span>{f.q}</span>
                  <span className="mt-0.5 shrink-0 text-accent transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="-mt-1 pb-4 pr-8 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 text-center md:py-20">
        <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-4xl">{h.finalTitle}</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">{h.finalText}</p>
        <a
          href={site.waitlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block w-full rounded-full bg-accent px-8 py-4 font-medium text-white hover:bg-accent-dark sm:w-auto"
        >
          {h.finalCta}
        </a>
      </section>
    </>
  );
}
