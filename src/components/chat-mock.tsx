type Msg = { from: "me" | "doc" | "sys"; text: string };

const messages: Msg[] = [
  { from: "sys", text: "Анонимно · ник @kot_23" },
  { from: "me", text: "Уже полгода прыщи на подбородке, ничего не помогает 😩" },
  { from: "me", text: "📷 фото_1.jpg  📷 фото_2.jpg" },
  {
    from: "doc",
    text: "Привет! Посмотрела фото. Пара уточнений: когда высыпаний становится больше? Чем умываешься сейчас?",
  },
  { from: "me", text: "Перед месячными. Умываюсь скрабом каждый день" },
  {
    from: "doc",
    text: "Скраб каждый день травмирует кожу, давай его уберём. Пришлю план ухода и что сдать, если не пройдёт за 6 недель 👇",
  },
  { from: "sys", text: "📄 Заключение и план ухода · PDF" },
];

export function ChatMock() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-[2.2rem] border border-black/10 bg-white p-3 shadow-xl shadow-accent/10">
      <div className="flex items-center gap-3 rounded-t-[1.7rem] bg-soft px-4 py-3">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm font-semibold text-white">
          Д
        </div>
        <div>
          <div className="text-sm font-semibold">Дерматолог</div>
          <div className="text-xs text-muted">ответ в течение 2 часов</div>
        </div>
      </div>
      <div className="flex flex-col gap-2 px-2 py-4 text-sm">
        {messages.map((m, i) =>
          m.from === "sys" ? (
            <div key={i} className="mx-auto rounded-full bg-soft px-3 py-1 text-xs text-muted">
              {m.text}
            </div>
          ) : (
            <div
              key={i}
              className={
                m.from === "me"
                  ? "ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-foreground px-3 py-2 text-background"
                  : "mr-auto max-w-[85%] rounded-2xl rounded-bl-md bg-soft px-3 py-2"
              }
            >
              {m.text}
            </div>
          ),
        )}
      </div>
    </div>
  );
}
