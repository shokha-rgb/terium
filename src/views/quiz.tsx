"use client";

import { useState } from "react";
import Link from "next/link";
import { site, tenge } from "@/lib/site";
import { getDict, type Lang } from "@/i18n";

// Scoring is language-independent: weights and flags by option index.
const META: { multi?: boolean; weights?: number[]; red?: number[] }[] = [
  { weights: [2, 1, 2, 2, 2, 0] },
  { multi: true },
  { weights: [0, 1, 2, 3] },
  { multi: true },
  { weights: [0, 1, 2, 3] },
  { multi: true, red: [0, 1, 2] },
];

export function QuizView({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const qz = t.quiz;
  const total = qz.questions.length;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[][]>(() => qz.questions.map(() => []));

  if (step >= total) {
    return (
      <Result
        lang={lang}
        answers={answers}
        onRestart={() => {
          setAnswers(qz.questions.map(() => []));
          setStep(0);
        }}
      />
    );
  }

  const q = qz.questions[step];
  const meta = META[step];
  const selected = answers[step];

  function choose(i: number) {
    const next = [...answers];
    if (meta.multi) {
      next[step] = selected.includes(i) ? selected.filter((x) => x !== i) : [...selected, i];
      setAnswers(next);
    } else {
      next[step] = [i];
      setAnswers(next);
      setStep(step + 1);
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="h-1.5 w-full rounded-full bg-soft">
        <div
          className="h-1.5 rounded-full bg-accent transition-all"
          style={{ width: `${(step / total) * 100}%` }}
        />
      </div>
      <p className="mt-6 text-sm text-muted">
        {qz.progress(step + 1, total)}
        {meta.multi ? ` · ${qz.multi}` : ""}
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{q.title}</h1>
      <div className="mt-6 flex flex-col gap-3">
        {q.options.map((label, i) => {
          const on = selected.includes(i);
          return (
            <button
              key={label}
              type="button"
              onClick={() => choose(i)}
              aria-pressed={on}
              className={`flex min-h-14 items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition sm:px-5 ${
                on ? "border-accent bg-accent/10" : "border-black/10 bg-white active:bg-soft sm:hover:border-accent/50"
              }`}
            >
              {meta.multi && (
                <span
                  aria-hidden
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border text-xs ${
                    on ? "border-accent bg-accent text-white" : "border-black/20"
                  }`}
                >
                  {on ? "✓" : ""}
                </span>
              )}
              <span>{label}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setStep(Math.max(0, step - 1))}
          className="py-3 text-sm text-muted disabled:invisible"
          disabled={step === 0}
        >
          {qz.back}
        </button>
        {meta.multi && (
          <button
            type="button"
            onClick={() => setStep(step + 1)}
            disabled={selected.length === 0}
            className="rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background disabled:opacity-30"
          >
            {qz.next}
          </button>
        )}
      </div>
      <p className="mt-10 text-xs text-muted">{qz.note}</p>
    </div>
  );
}

function Result({
  lang,
  answers,
  onRestart,
}: {
  lang: Lang;
  answers: number[][];
  onRestart: () => void;
}) {
  const t = getDict(lang);
  const qz = t.quiz;
  const red = answers.some((sel, qi) => sel.some((i) => META[qi].red?.includes(i)));
  const score = answers.reduce(
    (s, sel, qi) => s + sel.reduce((a, i) => a + (META[qi].weights?.[i] ?? 0), 0),
    0,
  );

  if (red) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-red-200 bg-red-50 p-6 sm:p-8">
        <h1 className="text-2xl font-semibold">{qz.redTitle}</h1>
        <p className="mt-3 text-muted">{qz.redText}</p>
        <button type="button" onClick={onRestart} className="mt-6 py-2 text-sm text-muted underline">
          {qz.restart}
        </button>
      </div>
    );
  }

  const level = qz.levels[score >= 6 ? 0 : score >= 3 ? 1 : 2];
  const label = (qi: number) => answers[qi].map((i) => qz.questions[qi].options[i]).join(", ");
  const summary = [label(0), label(1), label(2)].filter(Boolean);

  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-3xl bg-foreground p-6 text-background sm:p-8">
        <p className="text-sm text-background/60">{qz.resultLabel}</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{level.title}</h1>
        <p className="mt-4 text-background/80">{level.text}</p>
        {summary.length > 0 && (
          <div className="mt-6 rounded-2xl bg-white/10 p-4 text-sm">
            <div className="text-background/60">{qz.summaryLabel}</div>
            <div className="mt-1">{summary.join(" · ")}</div>
          </div>
        )}
      </div>
      <div className="mt-4 rounded-3xl border border-black/10 bg-white p-6 sm:mt-6 sm:p-8">
        <h2 className="text-xl font-semibold">{qz.launchTitle}</h2>
        <p className="mt-2 text-muted">{qz.launchText(tenge(site.price))}</p>
        <a
          href={site.waitlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 block rounded-full bg-accent px-6 py-3.5 text-center font-medium text-white hover:bg-accent-dark sm:inline-block"
        >
          {qz.launchCta}
        </a>
      </div>
      <div className="mt-6 flex justify-between text-sm text-muted">
        <button type="button" onClick={onRestart} className="py-2 underline">
          {qz.restart}
        </button>
        <Link href={t.prefix || "/"} className="py-2 underline">
          {qz.home}
        </Link>
      </div>
    </div>
  );
}
