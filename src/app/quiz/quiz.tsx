"use client";

import { useState } from "react";
import Link from "next/link";
import { site, tenge } from "@/lib/site";

type Option = { label: string; flag?: "red"; weight?: number };
type Question = { id: string; title: string; options: Option[]; multi?: boolean };

const questions: Question[] = [
  {
    id: "concern",
    title: "Что беспокоит больше всего?",
    options: [
      { label: "Прыщи и чёрные точки", weight: 2 },
      { label: "Следы и пятна после прыщей", weight: 1 },
      { label: "Покраснения, шелушение, зуд", weight: 2 },
      { label: "Родинка или новообразование", weight: 2 },
      { label: "Высыпания на теле", weight: 2 },
      { label: "Хочу просто подобрать уход", weight: 0 },
    ],
  },
  {
    id: "where",
    title: "Где чаще всего?",
    multi: true,
    options: [
      { label: "Лоб" },
      { label: "Щёки" },
      { label: "Подбородок и линия челюсти" },
      { label: "Спина или грудь" },
      { label: "Другое" },
    ],
  },
  {
    id: "how_long",
    title: "Как давно это длится?",
    options: [
      { label: "Меньше месяца", weight: 0 },
      { label: "1–6 месяцев", weight: 1 },
      { label: "Больше полугода", weight: 2 },
      { label: "Несколько лет", weight: 3 },
    ],
  },
  {
    id: "tried",
    title: "Что уже пробовал(а)?",
    multi: true,
    options: [
      { label: "Ничего" },
      { label: "Косметику из магазина" },
      { label: "Аптечные средства" },
      { label: "Советы из TikTok и блогов" },
      { label: "Был(а) у врача" },
    ],
  },
  {
    id: "feel",
    title: "Насколько это мешает жить?",
    options: [
      { label: "Почти не мешает", weight: 0 },
      { label: "Иногда напрягает", weight: 1 },
      { label: "Прячу лицо на фото и в жизни", weight: 2 },
      { label: "Сильно влияет на настроение", weight: 3 },
    ],
  },
  {
    id: "red",
    title: "Есть что-то из этого?",
    multi: true,
    options: [
      { label: "Родинка быстро меняется, кровоточит или болит", flag: "red" },
      { label: "Температура, отёк или сильная боль", flag: "red" },
      { label: "Высыпания появились после нового лекарства", flag: "red" },
      { label: "Нет, ничего такого" },
    ],
  },
];

export function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  const q = questions[step];
  const done = step >= questions.length;
  const selected = q ? (answers[q.id] ?? []) : [];

  function choose(label: string) {
    if (!q) return;
    if (q.multi) {
      const next = selected.includes(label)
        ? selected.filter((l) => l !== label)
        : [...selected, label];
      setAnswers({ ...answers, [q.id]: next });
    } else {
      setAnswers({ ...answers, [q.id]: [label] });
      setStep(step + 1);
    }
  }

  if (done) return <Result answers={answers} onRestart={() => { setAnswers({}); setStep(0); }} />;

  return (
    <div className="mx-auto max-w-xl">
      <div className="h-1.5 w-full rounded-full bg-soft">
        <div
          className="h-1.5 rounded-full bg-accent transition-all"
          style={{ width: `${(step / questions.length) * 100}%` }}
        />
      </div>
      <p className="mt-6 text-sm text-muted">
        Вопрос {step + 1} из {questions.length}
        {q.multi ? " · можно несколько" : ""}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{q.title}</h1>
      <div className="mt-6 flex flex-col gap-3">
        {q.options.map((o) => {
          const on = selected.includes(o.label);
          return (
            <button
              key={o.label}
              onClick={() => choose(o.label)}
              className={`rounded-2xl border px-5 py-4 text-left transition ${
                on ? "border-accent bg-accent/10" : "border-black/10 bg-white hover:border-accent/50"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex justify-between">
        <button
          onClick={() => setStep(Math.max(0, step - 1))}
          className="text-sm text-muted disabled:opacity-30"
          disabled={step === 0}
        >
          ← Назад
        </button>
        {q.multi && (
          <button
            onClick={() => setStep(step + 1)}
            disabled={selected.length === 0}
            className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background disabled:opacity-30"
          >
            Дальше
          </button>
        )}
      </div>
      <p className="mt-10 text-xs text-muted">
        Ответы не сохраняются и никуда не отправляются. Тест не ставит диагноз.
      </p>
    </div>
  );
}

function Result({
  answers,
  onRestart,
}: {
  answers: Record<string, string[]>;
  onRestart: () => void;
}) {
  const all = questions.flatMap((q) =>
    q.options.filter((o) => (answers[q.id] ?? []).includes(o.label)),
  );
  const red = all.some((o) => o.flag === "red");
  const score = all.reduce((s, o) => s + (o.weight ?? 0), 0);

  if (red) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-red-200 bg-red-50 p-8">
        <h1 className="text-2xl font-semibold">Лучше показаться врачу вживую</h1>
        <p className="mt-3 text-muted">
          То, что ты отметил(а), стоит посмотреть очно и без откладывания. Чат
          здесь не лучший вариант. Если резко стало плохо, звони 103.
        </p>
        <button onClick={onRestart} className="mt-6 text-sm text-muted underline">
          Пройти заново
        </button>
      </div>
    );
  }

  const level =
    score >= 6
      ? {
          title: "Пора показать кожу дерматологу",
          text: "Проблема длится давно и мешает жить. Самостоятельный подбор средств тут обычно ходит по кругу. Врач по фото скажет, что работает, а что зря.",
        }
      : score >= 3
        ? {
            title: "Дерматолог сэкономит тебе время и деньги",
            text: "Пока не критично, но лучше разобраться сейчас, чем покупать пятую баночку наугад.",
          }
        : {
            title: "Можно начать с правильного ухода",
            text: "Серьёзного повода для тревоги по ответам не видно. Врач поможет собрать простой уход, который не навредит.",
          };

  const summary = [
    answers.concern?.[0],
    answers.where?.join(", "),
    answers.how_long?.[0],
  ].filter(Boolean);

  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-3xl bg-foreground p-8 text-background">
        <p className="text-sm text-background/60">Твой результат</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">{level.title}</h1>
        <p className="mt-4 text-background/80">{level.text}</p>
        {summary.length > 0 && (
          <div className="mt-6 rounded-2xl bg-white/10 p-4 text-sm">
            <div className="text-background/60">Что ты расскажешь врачу:</div>
            <div className="mt-1">{summary.join(" · ")}</div>
          </div>
        )}
      </div>
      <div className="mt-6 rounded-3xl border border-black/10 bg-white p-8">
        <h2 className="text-xl font-semibold">Мы запускаемся в Алматы</h2>
        <p className="mt-2 text-muted">
          Встань в лист ожидания. Первые 50 человек получат консультацию
          дешевле {tenge(site.price)}.
        </p>
        <a
          href={site.waitlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-medium text-white hover:bg-accent-dark"
        >
          Встать в лист ожидания
        </a>
      </div>
      <div className="mt-6 flex justify-between text-sm text-muted">
        <button onClick={onRestart} className="underline">
          Пройти заново
        </button>
        <Link href="/" className="underline">
          На главную
        </Link>
      </div>
    </div>
  );
}
