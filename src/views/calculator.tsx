"use client";

import { useState } from "react";
import { site, tenge } from "@/lib/site";
import { getDict, type Lang } from "@/i18n";

export function Calculator({ lang }: { lang: Lang }) {
  const d = getDict(lang).doctors;
  const [perDay, setPerDay] = useState(6);
  const [days, setDays] = useState(20);
  const perChat = Math.round(site.price * site.doctorShare);
  const month = perChat * perDay * days;

  return (
    <div className="rounded-3xl bg-foreground p-6 text-background sm:p-8">
      <h3 className="text-xl font-semibold">{d.calcTitle}</h3>
      <label className="mt-6 block text-sm text-background/70">
        {d.calcPerDay} <b className="text-background">{perDay}</b>
        <input
          type="range"
          min={1}
          max={20}
          value={perDay}
          onChange={(e) => setPerDay(Number(e.target.value))}
          className="mt-3 h-6 w-full cursor-pointer accent-[#2f7a68]"
        />
      </label>
      <label className="mt-4 block text-sm text-background/70">
        {d.calcDays} <b className="text-background">{days}</b>
        <input
          type="range"
          min={4}
          max={30}
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="mt-3 h-6 w-full cursor-pointer accent-[#2f7a68]"
        />
      </label>
      <div className="mt-6 text-sm text-background/60">{d.calcMonth}</div>
      <div className="text-3xl font-semibold tabular-nums sm:text-4xl">{tenge(month)}</div>
      <p className="mt-3 text-sm text-background/60">
        {d.calcPerChat(tenge(perChat), Math.round(site.doctorShare * 100), tenge(site.price))}
      </p>
    </div>
  );
}
