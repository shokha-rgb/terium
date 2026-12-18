"use client";

import { useState } from "react";
import { getDemoDict } from "@/i18n/demo";
import { site, tenge } from "@/lib/site";
import { useDemo, shrinkImage } from "./store";
import { Bubbles, Composer, ConclusionDoc, DemoBanner } from "./ui";

type Step = "phone" | "code" | "nick" | "form" | "photos" | "pay";

const input =
  "mt-2 block w-full rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-base outline-none focus:border-accent";
const primary =
  "block w-full rounded-full bg-accent px-6 py-3.5 text-center font-medium text-white hover:bg-accent-dark disabled:opacity-40";

export function PatientApp({ lang, prefix }: { lang: "ru" | "kk"; prefix: string }) {
  const d = getDemoDict(lang);
  const p = d.patient;
  const demo = useDemo(lang, d);
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("+7 ");
  const [code, setCode] = useState("");
  const [nick, setNick] = useState("");
  const [concern, setConcern] = useState(0);
  const [duration, setDuration] = useState(1);
  const [details, setDetails] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [paying, setPaying] = useState(false);
  const [showDoc, setShowDoc] = useState(false);

  if (!demo.state) return <div className="h-[60vh]" />;
  const chat = demo.state.chats.find((c) => c.id === demo.state!.myChatId);

  async function addPhotos(files: FileList | null) {
    if (!files) return;
    const list = await Promise.all([...files].slice(0, 3 - photos.length).map((f) => shrinkImage(f)));
    setPhotos((x) => [...x, ...list].slice(0, 3));
  }

  function pay() {
    setPaying(true);
    setTimeout(() => {
      const id = demo.createChat({ nick: nick || "guest", concern, duration, details, photos });
      demo.send(id, "patient", `${d.concerns[concern]} · ${d.durations[duration]}${details ? `\n${details}` : ""}`);
      photos.forEach((ph) => demo.send(id, "patient", "", ph));
      demo.send(id, "system", p.waitingDoctor);
      setPaying(false);
    }, 1200);
  }

  if (chat) {
    return (
      <div className="flex h-[calc(100dvh-3.5rem)] flex-col">
        <DemoBanner d={d} onReset={demo.reset} />
        <div className="border-b border-black/5 bg-white">
          <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent font-semibold text-white">
              {d.doctor.name.split(" ")[1]?.[0] ?? "D"}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate font-semibold">{d.doctor.name}</div>
              <div className="truncate text-xs text-muted">
                {chat.status === "closed" ? d.status.closed : p.online}
              </div>
            </div>
            <span className="shrink-0 text-xs text-muted">{chat.id}</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto bg-soft/40">
          <div className="mx-auto max-w-2xl px-3 py-4 sm:px-4">
            <Bubbles
              messages={chat.messages}
              me="patient"
              lang={lang}
              extra={
                chat.conclusion ? (
                  <button
                    type="button"
                    onClick={() => setShowDoc(true)}
                    className="mr-auto flex w-[82%] items-center gap-3 rounded-2xl bg-white p-3 text-left ring-1 ring-accent/30"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-lg">📄</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{p.conclusionReady}</span>
                      <span className="block truncate text-xs text-muted">PDF · {chat.id}</span>
                    </span>
                    <span className="text-sm font-medium text-accent">{p.open}</span>
                  </button>
                ) : null
              }
            />
            {chat.status !== "closed" && (
              <a
                href={`${prefix}/demo/doctor`}
                target="_blank"
                rel="noopener"
                className="mx-auto mt-4 block w-fit rounded-full border border-dashed border-accent/50 px-4 py-2 text-center text-xs text-accent-dark"
              >
                {p.demoHint} →
              </a>
            )}
            {chat.status === "closed" && (
              <div className="mt-4 text-center">
                <p className="text-xs text-muted">{p.closedNote}</p>
                <button
                  type="button"
                  onClick={() => {
                    demo.leaveMyChat();
                    setStep("form");
                    setDetails("");
                    setPhotos([]);
                  }}
                  className="mt-3 rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-medium"
                >
                  {p.newRequest}
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="mx-auto w-full max-w-2xl">
          <Composer
            placeholder={p.inputPlaceholder}
            sendLabel={p.send}
            attachLabel={p.attach}
            onSend={(t) => demo.send(chat.id, "patient", t)}
            onPhoto={async (f) => demo.send(chat.id, "patient", "", await shrinkImage(f))}
          />
        </div>
        {showDoc && chat.conclusion && (
          <ConclusionDoc chat={chat} d={d} lang={lang} onClose={() => setShowDoc(false)} />
        )}
      </div>
    );
  }

  const order: Step[] = ["phone", "code", "nick", "form", "photos", "pay"];
  const idx = order.indexOf(step);
  const back = idx > 0 ? () => setStep(order[idx - 1]) : undefined;

  return (
    <>
      <DemoBanner d={d} onReset={demo.reset} />
      <div className="mx-auto max-w-md px-5 py-8 sm:py-12">
        <div className="mb-8 flex gap-1.5" aria-hidden>
          {order.map((s, i) => (
            <div key={s} className={`h-1.5 flex-1 rounded-full ${i <= idx ? "bg-accent" : "bg-soft"}`} />
          ))}
        </div>

        {step === "phone" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep("code");
            }}
          >
            <h1 className="text-2xl font-semibold tracking-tight">{p.loginTitle}</h1>
            <p className="mt-2 text-muted">{p.loginLead}</p>
            <label className="mt-6 block text-sm font-medium">
              {p.phone}
              <input
                className={input}
                type="tel"
                inputMode="tel"
                autoComplete="off"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
            <button type="submit" disabled={phone.replace(/\D/g, "").length < 6} className={`${primary} mt-6`}>
              {p.getCode}
            </button>
          </form>
        )}

        {step === "code" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep("nick");
            }}
          >
            <h1 className="text-2xl font-semibold tracking-tight">{p.codeTitle}</h1>
            <p className="mt-2 text-muted">{p.codeHint}</p>
            <input
              className={`${input} text-center text-2xl tracking-[0.5em]`}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={4}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              aria-label={p.codeTitle}
            />
            <button type="submit" disabled={code.length < 4} className={`${primary} mt-6`}>
              {p.enter}
            </button>
          </form>
        )}

        {step === "nick" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep("form");
            }}
          >
            <h1 className="text-2xl font-semibold tracking-tight">{p.nickTitle}</h1>
            <p className="mt-2 text-muted">{p.nickLead}</p>
            <input
              className={input}
              placeholder={p.nickPlaceholder}
              autoCapitalize="none"
              autoCorrect="off"
              maxLength={20}
              value={nick}
              onChange={(e) => setNick(e.target.value.replace(/[^\p{L}\p{N}._-]/gu, ""))}
              aria-label={p.nickTitle}
            />
            <button type="submit" disabled={nick.length < 2} className={`${primary} mt-6`}>
              {p.next}
            </button>
          </form>
        )}

        {step === "form" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep("photos");
            }}
          >
            <h1 className="text-2xl font-semibold tracking-tight">{p.formTitle}</h1>
            <fieldset className="mt-6">
              <legend className="text-sm font-medium">{p.concern}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {d.concerns.map((c, i) => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => setConcern(i)}
                    aria-pressed={concern === i}
                    className={`rounded-full border px-4 py-2.5 text-sm ${
                      concern === i ? "border-accent bg-accent/10" : "border-black/10 bg-white"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="mt-5">
              <legend className="text-sm font-medium">{p.duration}</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {d.durations.map((c, i) => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => setDuration(i)}
                    aria-pressed={duration === i}
                    className={`rounded-2xl border px-3 py-2.5 text-sm ${
                      duration === i ? "border-accent bg-accent/10" : "border-black/10 bg-white"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="mt-5 block text-sm font-medium">
              {p.details}
              <textarea
                className={`${input} min-h-28 resize-y`}
                placeholder={p.detailsPlaceholder}
                maxLength={600}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </label>
            <button type="submit" className={`${primary} mt-6`}>
              {p.next}
            </button>
          </form>
        )}

        {step === "photos" && (
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{p.photosTitle}</h1>
            <p className="mt-2 text-muted">{p.photosLead}</p>
            <div className="mt-6 grid grid-cols-3 gap-2">
              {photos.map((ph, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-2xl bg-soft">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ph} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setPhotos((x) => x.filter((_, j) => j !== i))}
                    className="absolute right-1 top-1 grid h-7 w-7 place-items-center rounded-full bg-black/60 text-sm text-white"
                    aria-label="×"
                  >
                    ×
                  </button>
                </div>
              ))}
              {photos.length < 3 && (
                <label className="grid aspect-square cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-black/15 bg-white text-center text-xs text-muted">
                  <span>
                    <span className="block text-2xl">＋</span>
                    {p.addPhoto}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      addPhotos(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>
              )}
            </div>
            <p className="mt-4 text-xs text-muted">{p.photosNote}</p>
            <button type="button" onClick={() => setStep("pay")} className={`${primary} mt-6`}>
              {p.next}
            </button>
          </div>
        )}

        {step === "pay" && (
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{p.payTitle}</h1>
            <div className="mt-6 rounded-3xl bg-white p-5 ring-1 ring-black/5">
              <div className="flex items-start justify-between gap-4">
                <span>{p.payItem}</span>
                <span className="shrink-0 font-semibold">{tenge(site.price)}</span>
              </div>
              <div className="mt-2 text-sm text-muted">
                {d.concerns[concern]} · @{nick}
              </div>
            </div>
            <p className="mt-4 text-xs text-muted">{p.payNote}</p>
            <button
              type="button"
              onClick={pay}
              disabled={paying}
              className="mt-6 block w-full rounded-full bg-[#f14635] px-6 py-3.5 font-medium text-white disabled:opacity-60"
            >
              {paying ? p.paying : p.payKaspi}
            </button>
            <button
              type="button"
              onClick={pay}
              disabled={paying}
              className="mt-3 block w-full rounded-full border border-black/15 bg-white px-6 py-3.5 font-medium disabled:opacity-60"
            >
              {p.payCard}
            </button>
          </div>
        )}

        {back && (
          <button type="button" onClick={back} className="mt-4 w-full py-3 text-sm text-muted">
            ← {p.back}
          </button>
        )}
      </div>
    </>
  );
}
