"use client";

import { useEffect, useState } from "react";
import { getDemoDict } from "@/i18n/demo";
import { site, tenge } from "@/lib/site";
import { useDemo, type Chat } from "./store";
import { Bubbles, Composer, ConclusionDoc, DemoBanner } from "./ui";

const chip: Record<Chat["status"], string> = {
  new: "bg-accent text-white",
  active: "bg-amber-100 text-amber-900",
  closed: "bg-black/5 text-muted",
};

function useNow() {
  const [now, setNow] = useState(0);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function DoctorApp({ lang, prefix }: { lang: "ru" | "kk"; prefix: string }) {
  const d = getDemoDict(lang);
  const t = d.doctor;
  const demo = useDemo(lang, d);
  const now = useNow();
  const [openId, setOpenId] = useState<string | null>(null);
  const [form, setForm] = useState<null | { summary: string; recs: string; follow: string; inPerson: boolean; ai: boolean }>(null);
  const [showDoc, setShowDoc] = useState(false);

  if (!demo.state) return <div className="h-[60vh]" />;
  const chats = demo.state.chats;
  const chat = chats.find((c) => c.id === openId);
  const fresh = chats.find((c) => c.status === "new");
  const ago = (ts: number) => t.ago(Math.max(0, Math.floor((now - ts) / 60000)));

  function open(id: string) {
    setOpenId(id);
    setForm(null);
    setShowDoc(false);
  }

  const list = (
    <div>
      {fresh && (
        <div className="mb-5">
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-muted">{t.tgTitle}</div>
          <div className="overflow-hidden rounded-2xl bg-[#e7eef5] p-3 ring-1 ring-black/5">
            <div className="flex items-start gap-2.5">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-white">
                t.
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-[#2a7ab8]">{t.tgBot}</div>
                <div className="mt-1 rounded-2xl rounded-tl-md bg-white px-3 py-2 text-sm shadow-sm">
                  <div className="whitespace-pre-line">{t.tgText(fresh.id, d.concerns[fresh.concern])}</div>
                  <div className="mt-1 text-right text-[10px] text-muted">{ago(fresh.createdAt)}</div>
                </div>
                <button
                  type="button"
                  onClick={() => open(fresh.id)}
                  className="mt-1.5 w-full rounded-xl bg-white/70 py-2.5 text-sm font-medium text-[#2a7ab8]"
                >
                  {t.tgButton}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="mb-2 text-xs font-medium uppercase tracking-wide text-muted">{t.queue}</div>
      {chats.length === 0 && <p className="text-muted">{t.empty}</p>}
      <ul className="flex flex-col gap-2">
        {chats.map((c) => {
          const last = [...c.messages].reverse().find((m) => m.from !== "system");
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => open(c.id)}
                className={`flex w-full items-start gap-3 rounded-2xl p-3 text-left ring-1 transition ${
                  c.id === openId ? "bg-soft ring-accent/40" : "bg-white ring-black/5 hover:ring-black/15"
                }`}
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-soft font-semibold text-accent-dark">
                  {c.nick[0]?.toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium">@{c.nick}</span>
                    <span className="shrink-0 text-[11px] text-muted">{ago(c.createdAt)}</span>
                  </div>
                  <div className="truncate text-sm text-muted">{d.concerns[c.concern]}</div>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${chip[c.status]}`}>
                      {d.status[c.status]}
                    </span>
                    <span className="text-[11px] text-muted">
                      {tenge(site.price)} · {t.paid}
                    </span>
                  </div>
                  {last?.text && <div className="mt-1 truncate text-xs text-muted">{last.text}</div>}
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  let detail: React.ReactNode = null;
  if (chat) {
    const closed = chat.status === "closed";
    detail = (
      <div className="flex h-full min-h-0 flex-col">
        <div className="flex items-center gap-3 border-b border-black/5 bg-white px-3 py-2.5">
          <button
            type="button"
            onClick={() => setOpenId(null)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-xl md:hidden"
            aria-label={t.backToList}
          >
            ←
          </button>
          <div className="min-w-0 flex-1">
            <div className="truncate font-semibold">
              @{chat.nick} <span className="font-normal text-muted">{chat.id}</span>
            </div>
            <div className="truncate text-xs text-muted">{d.concerns[chat.concern]}</div>
          </div>
          {closed ? (
            <button
              type="button"
              onClick={() => setShowDoc(true)}
              className="shrink-0 rounded-full border border-black/15 px-4 py-2 text-sm font-medium"
            >
              PDF
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setForm({ summary: "", recs: "", follow: "", inPerson: chat.concern === 3, ai: false })}
              className="shrink-0 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white"
            >
              {t.conclusionBtn}
            </button>
          )}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-4">
          <div className="mb-4 rounded-2xl bg-white p-3 text-sm ring-1 ring-black/5">
            <div className="mb-1 text-xs font-medium text-accent-dark">✦ {t.anamnesisTitle}</div>
            <ul className="space-y-0.5">
              {t
                .anamnesis({
                  concern: d.concerns[chat.concern],
                  duration: d.durations[chat.duration],
                  details: chat.details,
                  photos: chat.photos.length,
                })
                .map((line, i) => (
                  <li key={i} className="break-words">
                    {line}
                  </li>
                ))}
            </ul>
          </div>
          <Bubbles messages={chat.messages} me="doctor" lang={lang} />
          {closed && <p className="mt-4 text-center text-xs text-muted">{t.closed}</p>}
        </div>
        {!closed && (
          <>
            <div className="flex gap-2 overflow-x-auto border-t border-black/5 bg-background px-2 pt-2 [scrollbar-width:none]">
              {t.templates.map((tpl, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => demo.send(chat.id, "doctor", tpl)}
                  className="max-w-[16rem] shrink-0 truncate rounded-full border border-black/10 bg-white px-3 py-2 text-xs"
                >
                  {tpl}
                </button>
              ))}
            </div>
            <Composer
              placeholder={t.replyPlaceholder}
              sendLabel={t.send}
              onSend={(text) => demo.send(chat.id, "doctor", text)}
            />
          </>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] flex-col">
      <DemoBanner
        d={d}
        onReset={() => {
          demo.reset();
          setOpenId(null);
          setForm(null);
        }}
      />
      <div className="border-b border-black/5 bg-white">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2.5">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-white">
            {t.name.split(" ")[1]?.[0] ?? "D"}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">{t.name}</div>
            <div className="truncate text-xs text-muted">{t.role}</div>
          </div>
          <a
            href={`${prefix}/demo/patient`}
            target="_blank"
            rel="noopener"
            className="shrink-0 rounded-full border border-dashed border-accent/50 px-3 py-2 text-xs font-medium text-accent-dark"
          >
            {d.switchToPatient}
          </a>
        </div>
      </div>
      <div className="mx-auto flex min-h-0 w-full max-w-5xl flex-1">
        <aside
          className={`min-h-0 w-full overflow-y-auto p-3 sm:p-4 md:block md:w-80 md:shrink-0 md:border-r md:border-black/5 ${
            chat ? "hidden" : "block"
          }`}
        >
          {list}
        </aside>
        <section className={`min-h-0 min-w-0 flex-1 ${chat ? "block" : "hidden md:block"}`}>
          {detail ?? <div className="grid h-full place-items-center p-6 text-center text-muted">{t.queue}</div>}
        </section>
      </div>

      {form && chat && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-6" role="dialog" aria-modal>
          <div className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:rounded-3xl sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">{t.conclusionTitle}</h2>
              <button
                type="button"
                onClick={() => setForm({ ...d.doctor.drafts[chat.concern], inPerson: form.inPerson, ai: true })}
                className="shrink-0 rounded-full bg-soft px-4 py-2 text-sm font-medium text-accent-dark"
              >
                ✦ {t.aiDraft}
              </button>
            </div>
            {form.ai && <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-900">{t.aiDraftNote}</p>}
            {(["summary", "recs", "follow"] as const).map((k) => (
              <label key={k} className="mt-4 block">
                <span className="text-sm font-medium">
                  {k === "summary" ? t.fSummary : k === "recs" ? t.fRecs : t.fFollow}
                </span>
                <textarea
                  value={form[k]}
                  rows={k === "recs" ? 5 : 2}
                  onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                  className="mt-1 block w-full rounded-2xl border border-black/10 px-3 py-2.5 text-base outline-none focus:border-accent"
                />
              </label>
            ))}
            <label className="mt-4 flex min-h-11 items-center gap-3">
              <input
                type="checkbox"
                checked={form.inPerson}
                onChange={(e) => setForm({ ...form, inPerson: e.target.checked })}
                className="h-5 w-5 accent-[#2f7a68]"
              />
              <span className="text-sm">{t.fInPerson}</span>
            </label>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row-reverse">
              <button
                type="button"
                disabled={!form.summary.trim() || !form.recs.trim()}
                onClick={() => {
                  demo.conclude(chat.id, {
                    summary: form.summary.trim(),
                    recs: form.recs.trim(),
                    follow: form.follow.trim(),
                    inPerson: form.inPerson,
                  });
                  demo.send(chat.id, "system", t.closed);
                  setForm(null);
                }}
                className="flex-1 rounded-full bg-accent px-6 py-3.5 font-medium text-white disabled:opacity-40"
              >
                {t.sendConclusion}
              </button>
              <button
                type="button"
                onClick={() => setForm(null)}
                className="flex-1 rounded-full border border-black/15 px-6 py-3.5 font-medium"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      {showDoc && chat?.conclusion && <ConclusionDoc chat={chat} d={d} lang={lang} onClose={() => setShowDoc(false)} />}
    </div>
  );
}
