import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Конфиденциальность · Terium" };

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Конфиденциальность</h1>
      <div className="mt-6 space-y-4 text-muted">
        <p>
          Сейчас {site.domain} работает в режиме листа ожидания. Сайт не
          собирает и не хранит персональные или медицинские данные. Ответы
          теста обрабатываются только в твоём браузере и никуда не
          отправляются.
        </p>
        <p>
          Лист ожидания ведётся в Telegram. Подписываясь, ты делишься с нами
          только тем, что видно в твоём профиле Telegram.
        </p>
        <p>
          Полная политика обработки персональных данных появится до запуска
          консультаций, вместе с согласием на обработку данных и публичной
          офертой клиники-партнёра.
        </p>
      </div>
    </section>
  );
}
