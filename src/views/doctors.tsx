import Link from "next/link";
import { doctorContact } from "@/lib/site";
import type { Dict } from "@/i18n";
import { Calculator } from "./calculator";

export function DoctorsView({ t }: { t: Dict }) {
  const d = t.doctors;
  return (
    <>
      <section className="mx-auto max-w-5xl px-5 pb-10 pt-10 md:pb-12 md:pt-20">
        <p className="inline-block rounded-full bg-soft px-3 py-1 text-xs font-medium text-accent-dark">
          {d.badge}
        </p>
        <h1 className="mt-5 max-w-3xl text-[2.1rem] font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl">
          {d.h1a} <span className="text-accent">{d.h1b}</span> {d.h1c}
        </h1>
        <p className="mt-5 max-w-xl text-base text-muted sm:text-lg">{d.lead}</p>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-5 pb-16 md:grid-cols-2 md:gap-8">
        <div className="grid gap-3 sm:gap-4">
          {d.points.map((p) => (
            <div key={p.title} className="rounded-3xl border border-black/10 bg-white p-5 sm:p-6">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-1 text-muted">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="md:sticky md:top-20 md:self-start">
          <Calculator lang={t.lang} />
          <div className="mt-4 rounded-3xl bg-soft p-6 sm:mt-5">
            <h3 className="font-semibold">{d.pilotTitle}</h3>
            <p className="mt-1 text-muted">{d.pilotText}</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={doctorContact(d.waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent px-6 py-3.5 text-center font-medium text-white hover:bg-accent-dark"
              >
                {d.pilotCta}
              </a>
              <Link
                href={`${t.prefix}/demo/doctor`}
                className="rounded-full border border-black/15 bg-white px-6 py-3.5 text-center font-medium hover:border-black/30"
              >
                {d.demoCta}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
