"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import type { DemoDict } from "@/i18n/demo-ru";

export type Msg = { id: string; from: "patient" | "doctor" | "system"; text: string; at: number; photo?: string };
export type Conclusion = { summary: string; recs: string; follow: string; inPerson: boolean; at: number };
export type Chat = {
  id: string;
  nick: string;
  concern: number;
  duration: number;
  details: string;
  photos: string[];
  status: "new" | "active" | "closed";
  createdAt: number;
  messages: Msg[];
  conclusion?: Conclusion;
};
export type DemoState = { v: 1; chats: Chat[]; myChatId?: string; seq: number };

const uid = () => Math.random().toString(36).slice(2, 10);

// Abstract placeholder "photos": soft gradients, no real faces or skin.
export function placeholderPhoto(seed: number) {
  const hues = [18, 28, 8, 35, 22];
  const h = hues[seed % hues.length];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><defs><radialGradient id='g' cx='50%' cy='45%' r='65%'><stop offset='0' stop-color='hsl(${h},55%,78%)'/><stop offset='1' stop-color='hsl(${h},40%,62%)'/></radialGradient></defs><rect width='240' height='240' fill='url(#g)'/>${[0, 1, 2, 3, 4]
    .map((i) => `<circle cx='${50 + ((i * 47 + seed * 31) % 150)}' cy='${60 + ((i * 59 + seed * 17) % 130)}' r='${4 + (i % 3) * 2}' fill='hsl(${h - 10},60%,55%)' opacity='.7'/>`)
    .join("")}<text x='12' y='228' font-family='sans-serif' font-size='13' fill='white' opacity='.8'>demo</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function seedState(d: DemoDict): DemoState {
  const now = Date.now();
  const chats: Chat[] = d.seed.map((s, i) => {
    const created = now - s.minutesAgo * 60_000;
    const closed = "closed" in s && s.closed;
    return {
      id: `#10${41 + i}`,
      nick: s.nick,
      concern: s.concern,
      duration: s.duration,
      details: s.details,
      photos: [placeholderPhoto(i * 3), placeholderPhoto(i * 3 + 1)],
      status: closed ? "closed" : s.messages.length ? "active" : "new",
      createdAt: created,
      messages: s.messages.map((m, j) => ({ id: uid(), from: m.from, text: m.text, at: created + (j + 1) * 120_000 })),
      conclusion: closed
        ? { summary: d.doctor.drafts[s.concern].summary, recs: d.doctor.drafts[s.concern].recs, follow: d.doctor.drafts[s.concern].follow, inPerson: false, at: created + 600_000 }
        : undefined,
    };
  });
  return { v: 1, chats: chats.reverse(), seq: 44 };
}

const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; state: DemoState }>();

function read(key: string, d: DemoDict): DemoState {
  const raw = typeof window === "undefined" ? null : localStorage.getItem(key);
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.state;
  let state: DemoState;
  try {
    state = raw ? (JSON.parse(raw) as DemoState) : seedState(d);
    if (state.v !== 1) state = seedState(d);
  } catch {
    state = seedState(d);
  }
  cache.set(key, { raw, state });
  return state;
}

function write(key: string, state: DemoState) {
  const raw = JSON.stringify(state);
  try {
    localStorage.setItem(key, raw);
  } catch {
    // Storage full (large photos): keep state in memory for this session.
  }
  cache.set(key, { raw: localStorage.getItem(key), state });
  listeners.forEach((l) => l());
}

export function useDemo(lang: string, d: DemoDict) {
  const key = `terium-demo-v1-${lang}`;

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) listeners.forEach((l) => l());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]);

  const state = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => read(key, d),
    () => null,
  );

  const update = useCallback(
    (fn: (s: DemoState) => DemoState) => write(key, fn(read(key, d))),
    [key, d],
  );

  const actions = {
    createChat(input: Pick<Chat, "nick" | "concern" | "duration" | "details" | "photos">) {
      let id = "";
      update((s) => {
        id = `#10${s.seq + 1}`;
        const chat: Chat = { ...input, id, status: "new", createdAt: Date.now(), messages: [] };
        return { ...s, seq: s.seq + 1, chats: [chat, ...s.chats], myChatId: id };
      });
      return id;
    },
    send(chatId: string, from: Msg["from"], text: string, photo?: string) {
      update((s) => ({
        ...s,
        chats: s.chats.map((c) =>
          c.id !== chatId
            ? c
            : {
                ...c,
                status: c.status === "new" && from === "doctor" ? "active" : c.status,
                messages: [...c.messages, { id: uid(), from, text, at: Date.now(), photo }],
              },
        ),
      }));
    },
    conclude(chatId: string, conclusion: Omit<Conclusion, "at">) {
      update((s) => ({
        ...s,
        chats: s.chats.map((c) =>
          c.id === chatId ? { ...c, status: "closed", conclusion: { ...conclusion, at: Date.now() } } : c,
        ),
      }));
    },
    leaveMyChat() {
      update((s) => ({ ...s, myChatId: undefined }));
    },
    reset() {
      write(key, seedState(d));
    },
  };

  return { state, ...actions };
}

// Downscale an uploaded image in the browser so the demo never ships full-size photos anywhere.
export function shrinkImage(file: File, max = 480): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.7));
    };
    img.onerror = reject;
    img.src = url;
  });
}

export function fmtTime(ts: number, lang: string) {
  return new Date(ts).toLocaleTimeString(lang === "kk" ? "kk-KZ" : "ru-RU", { hour: "2-digit", minute: "2-digit" });
}
