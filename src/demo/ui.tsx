"use client";

import { useEffect, useRef } from "react";
import type { DemoDict } from "@/i18n/demo";
import { fmtTime, type Chat, type Msg } from "./store";

export function DemoBanner({ d, onReset }: { d: DemoDict; onReset?: () => void }) {
  return (
    <div className="border-b border-amber-200 bg-amber-50 text-amber-900">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-5">
        <span>{d.banner}</span>
        {onReset && (
          <button type="button" onClick={onReset} className="shrink-0 py-1 font-medium underline">
            {d.reset}
          </button>
        )}
      </div>
    </div>
  );
}

export function Bubbles({
  messages,
  me,
  lang,
  extra,
}: {
  messages: Msg[];
  me: "patient" | "doctor";
  lang: string;
  extra?: React.ReactNode;
}) {
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [messages.length]);
  return (
    <div className="flex flex-col gap-2 text-[15px] leading-snug">
      {messages.map((m) =>
        m.from === "system" ? (
          <div key={m.id} className="mx-auto my-1 max-w-[90%] rounded-2xl bg-soft px-3 py-2 text-center text-xs text-muted">
            {m.text}
          </div>
        ) : (
          <div
            key={m.id}
            className={`max-w-[82%] break-words rounded-2xl px-3 py-2 ${
              m.from === me
                ? "ml-auto rounded-br-md bg-foreground text-background"
                : "mr-auto rounded-bl-md bg-white ring-1 ring-black/5"
            }`}
          >
            {m.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={m.photo} alt="" className="mb-1 max-h-48 w-full rounded-xl object-cover" />
            )}
            {m.text && <div className="whitespace-pre-line">{m.text}</div>}
            <div className={`mt-0.5 text-right text-[10px] ${m.from === me ? "text-background/50" : "text-muted"}`}>
              {fmtTime(m.at, lang)}
            </div>
          </div>
        ),
      )}
      {extra}
      <div ref={end} />
    </div>
  );
}

export function Composer({
  placeholder,
  sendLabel,
  onSend,
  onPhoto,
  attachLabel,
  disabled,
}: {
  placeholder: string;
  sendLabel: string;
  onSend: (text: string) => void;
  onPhoto?: (file: File) => void;
  attachLabel?: string;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  function submit() {
    const v = ref.current?.value.trim();
    if (!v) return;
    onSend(v);
    ref.current!.value = "";
    ref.current!.style.height = "";
  }
  return (
    <div className="flex items-end gap-2 border-t border-black/5 bg-background p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:p-3">
      {onPhoto && (
        <>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onPhoto(f);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            disabled={disabled}
            onClick={() => fileRef.current?.click()}
            aria-label={attachLabel}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-black/10 bg-white text-lg disabled:opacity-40"
          >
            📷
          </button>
        </>
      )}
      <textarea
        ref={ref}
        rows={1}
        disabled={disabled}
        placeholder={placeholder}
        onInput={(e) => {
          const t = e.currentTarget;
          t.style.height = "";
          t.style.height = Math.min(t.scrollHeight, 120) + "px";
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            submit();
          }
        }}
        className="min-h-11 flex-1 resize-none rounded-3xl border border-black/10 bg-white px-4 py-2.5 text-base outline-none focus:border-accent disabled:opacity-40"
      />
      <button
        type="button"
        disabled={disabled}
        onClick={submit}
        aria-label={sendLabel}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-white disabled:opacity-40"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
          <path d="M3.4 20.4 21 12 3.4 3.6 3.3 10l12.6 2-12.6 2z" />
        </svg>
      </button>
    </div>
  );
}

export function ConclusionDoc({
  chat,
  d,
  lang,
  onClose,
}: {
  chat: Chat;
  d: DemoDict;
  lang: string;
  onClose: () => void;
}) {
  const c = chat.conclusion!;
  const date = new Date(c.at).toLocaleDateString(lang === "kk" ? "kk-KZ" : "ru-RU");
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 p-3 sm:p-8" role="dialog" aria-modal>
      <div className="print-area mx-auto max-w-2xl rounded-2xl bg-white p-6 text-[15px] shadow-xl sm:p-10">
        <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
          <div>
            <div className="text-lg font-semibold">
              terium<span className="text-accent">.</span>
            </div>
            <div className="text-xs text-muted">{d.pdf.clinic}</div>
          </div>
          <div className="text-right text-xs text-muted">{chat.id}</div>
        </div>
        <h2 className="mt-5 text-xl font-semibold">{d.pdf.title}</h2>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted">{d.pdf.patient}</dt>
          <dd>@{chat.nick}</dd>
          <dt className="text-muted">{d.pdf.date}</dt>
          <dd>{date}</dd>
          <dt className="text-muted">{d.pdf.doctor}</dt>
          <dd>{d.doctor.name}</dd>
        </dl>
        <h3 className="mt-6 font-semibold">{d.doctor.fSummary}</h3>
        <p className="mt-1 whitespace-pre-line">{c.summary}</p>
        <h3 className="mt-5 font-semibold">{d.doctor.fRecs}</h3>
        <p className="mt-1 whitespace-pre-line">{c.recs}</p>
        <h3 className="mt-5 font-semibold">{d.doctor.fFollow}</h3>
        <p className="mt-1 whitespace-pre-line">{c.follow}</p>
        {c.inPerson && (
          <p className="mt-5 rounded-xl bg-amber-50 px-3 py-2 font-medium text-amber-900">{d.doctor.fInPerson}</p>
        )}
        <p className="mt-8 border-t border-black/10 pt-4 text-xs text-muted">{d.pdf.disclaimer}</p>
        <div className="no-print mt-6 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-full bg-accent px-6 py-3 font-medium text-white"
          >
            {d.pdf.print}
          </button>
          <button type="button" onClick={onClose} className="rounded-full border border-black/15 px-6 py-3 font-medium">
            {d.pdf.close}
          </button>
        </div>
      </div>
    </div>
  );
}
