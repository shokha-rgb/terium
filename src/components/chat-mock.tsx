import type { Dict } from "@/i18n";

export function ChatMock({ t }: { t: Dict }) {
  return (
    <div className="mx-auto w-full max-w-sm rounded-[2rem] border border-black/10 bg-white p-2.5 shadow-xl shadow-accent/10 sm:rounded-[2.2rem] sm:p-3">
      <div className="flex items-center gap-3 rounded-t-[1.6rem] bg-soft px-4 py-3">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-white">
          {t.chat.letter}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold">{t.chat.doctor}</div>
          <div className="text-xs text-muted">{t.chat.response}</div>
        </div>
      </div>
      <div className="flex flex-col gap-2 px-1.5 py-4 text-[13px] leading-snug sm:px-2 sm:text-sm">
        {t.chat.messages.map((m, i) =>
          m.from === "sys" ? (
            <div key={i} className="mx-auto max-w-full rounded-full bg-soft px-3 py-1 text-center text-xs text-muted">
              {m.text}
            </div>
          ) : (
            <div
              key={i}
              className={
                m.from === "me"
                  ? "ml-auto max-w-[82%] break-words rounded-2xl rounded-br-md bg-foreground px-3 py-2 text-background"
                  : "mr-auto max-w-[86%] break-words rounded-2xl rounded-bl-md bg-soft px-3 py-2"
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
