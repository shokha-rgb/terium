import Link from "next/link";
import { ChatMock } from "@/components/chat-mock";
import { site, tenge } from "@/lib/site";

const steps = [
  {
    title: "Пройди тест и опиши проблему",
    text: "Пара минут: что беспокоит, как давно, чем пользуешься. Без имени и без камеры.",
  },
  {
    title: "Пришли фото кожи",
    text: "Лицо можно не показывать целиком. Фото видит только твой врач.",
  },
  {
    title: "Получи ответ дерматолога",
    text: `В течение ${site.responseHours} часов: разбор, план ухода и заключение в PDF. 3 дня на уточнения.`,
  },
];

const topics = [
  "Акне и прыщи",
  "Постакне и пятна",
  "Жирная или сухая кожа",
  "Покраснения и раздражение",
  "Подбор ухода",
  "Высыпания на теле",
  "Родинки: стоит ли идти к врачу",
  "Выпадение волос",
];

const faq = [
  {
    q: "Это правда анонимно?",
    a: "Да. Ты пишешь под ником, имя врачу не нужно. Номер телефона нужен только для входа, и врач его не видит.",
  },
  {
    q: "Кто мне отвечает?",
    a: "Сертифицированный дерматолог лицензированной клиники-партнёра. Не бот и не консультант магазина.",
  },
  {
    q: "А если нужен очный приём?",
    a: "Врач честно скажет, если по фото нельзя разобраться или нужны анализы, и подскажет, куда идти.",
  },
  {
    q: "Можно выписать лекарства?",
    a: "Врач подберёт уход и лечение. Для части препаратов нужен очный осмотр и анализы, это правило, а не наша прихоть.",
  },
  {
    q: "Что если что-то срочное?",
    a: "Чат не для экстренных случаев. Если резко стало плохо, отёк, температура или сильная боль, звони 103.",
  },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-5xl items-center gap-12 px-5 pb-16 pt-12 md:grid-cols-2 md:pt-20">
        <div>
          <p className="inline-block rounded-full bg-soft px-3 py-1 text-xs font-medium text-accent-dark">
            Скоро в Алматы · лист ожидания открыт
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Покажи кожу дерматологу.
            <br />
            <span className="text-accent">Анонимно.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            Без записи, очередей и неловких разговоров. Пишешь в чат, отправляешь
            фото, врач отвечает в течение {site.responseHours} часов.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/quiz"
              className="rounded-full bg-accent px-6 py-3 font-medium text-white hover:bg-accent-dark"
            >
              Пройти тест кожи
            </Link>
            <a
              href={site.waitlistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-black/15 px-6 py-3 font-medium hover:bg-soft"
            >
              В лист ожидания
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">
            Первая консультация: {tenge(site.price)}
          </p>
        </div>
        <ChatMock />
      </section>

      <section className="bg-soft/60">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="text-3xl font-semibold tracking-tight">Как это работает</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-3xl bg-white p-6">
                <div className="text-sm font-semibold text-accent">0{i + 1}</div>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">С чем можно прийти</h2>
        <p className="mt-3 max-w-xl text-muted">
          Всё, что стыдно или лень нести в клинику. Врач видел это тысячу раз.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {topics.map((t) => (
            <span key={t} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm">
              {t}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-16">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-foreground p-8 text-background">
            <h3 className="text-2xl font-semibold">Первая консультация</h3>
            <div className="mt-4 text-5xl font-semibold">{tenge(site.price)}</div>
            <ul className="mt-6 space-y-2 text-background/80">
              <li>· Чат с дерматологом и разбор фото</li>
              <li>· Ответ в течение {site.responseHours} часов</li>
              <li>· Заключение и план ухода в PDF</li>
              <li>· 3 дня на уточняющие вопросы</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-black/10 p-8">
            <h3 className="text-2xl font-semibold">Контроль результата</h3>
            <div className="mt-4 text-5xl font-semibold">{tenge(site.followUpPrice)}</div>
            <p className="mt-6 text-muted">
              Через 2–6 недель показываешь, что изменилось. Врач корректирует
              уход. Кожа не меняется за один день, поэтому контроль важнее
              первого ответа.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft/60">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="text-3xl font-semibold tracking-tight">Вопросы</h2>
          <div className="mt-8 divide-y divide-black/10">
            {faq.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer list-none text-lg font-medium">
                  {f.q}
                </summary>
                <p className="mt-2 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20 text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Хватит гуглить. Спроси врача.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Мы запускаемся в Алматы. Первые 50 из листа ожидания получат
          консультацию со скидкой.
        </p>
        <a
          href={site.waitlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full bg-accent px-8 py-4 font-medium text-white hover:bg-accent-dark"
        >
          Встать в лист ожидания
        </a>
      </section>
    </>
  );
}
