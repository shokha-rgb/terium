import type { Metadata } from "next";
import { Calculator } from "./calculator";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Дерматологам · Terium",
  description: "Консультируйте в чате с телефона. Пациентов и рутину берём на себя.",
};

const points = [
  {
    title: "Пациенты приходят к вам",
    text: "Мы ведём TikTok и Instagram для молодой аудитории и приводим людей, которые уже готовы платить.",
  },
  {
    title: "ИИ-ассистент делает рутину",
    text: "До вас пациент проходит анкету, ассистент собирает анамнез и готовит черновик заключения. Вы проверяете и правите, а не пишете с нуля.",
  },
  {
    title: "Когда удобно, с телефона",
    text: "Без видеозвонков и расписания. Отвечаете в течение 2 часов в свободное время.",
  },
  {
    title: "Очные пациенты в вашу клинику",
    text: "Если по фото не разобраться, пациент идёт к вам на приём. Эти деньги целиком ваши.",
  },
  {
    title: "Растёт ваш личный бренд",
    text: "Из ваших ответов мы монтируем рилсы с вашим лицом. Без вашего согласия ничего не публикуем.",
  },
  {
    title: "Всё по закону",
    text: "Консультации идут через лицензированную клинику, данные пациентов хранятся на серверах в Казахстане.",
  },
];

export default function DoctorsPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-5 pb-12 pt-12 md:pt-20">
        <p className="inline-block rounded-full bg-soft px-3 py-1 text-xs font-medium text-accent-dark">
          Для дерматологов и клиник · Алматы
        </p>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
          Консультируйте в чате. <span className="text-accent">Пациентов и рутину</span> берём на себя.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          {site.name} это анонимный чат с дерматологом для молодёжи 16–30 лет.
          Ищем первых врачей-партнёров для запуска.
        </p>
      </section>

      <section className="mx-auto grid max-w-5xl gap-8 px-5 pb-16 md:grid-cols-2">
        <div className="grid gap-4">
          {points.map((p) => (
            <div key={p.title} className="rounded-3xl border border-black/10 bg-white p-6">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-1 text-muted">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="md:sticky md:top-20 md:self-start">
          <Calculator />
          <div className="mt-5 rounded-3xl bg-soft p-6">
            <h3 className="font-semibold">Пилот на 30 дней</h3>
            <p className="mt-1 text-muted">
              Ноль вложений и обязательств. Выйти можно в любой день. Покажем
              платформу за 10 минут.
            </p>
            <a
              href={site.doctorContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full bg-accent px-6 py-3 font-medium text-white hover:bg-accent-dark"
            >
              Обсудить партнёрство
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
