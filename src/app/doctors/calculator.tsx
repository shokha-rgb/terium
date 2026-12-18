"use client";

import { useState } from "react";
import { site, tenge } from "@/lib/site";

export function Calculator() {
  const [perDay, setPerDay] = useState(6);
  const [days, setDays] = useState(20);
  const perChat = Math.round(site.price * site.doctorShare);
  const month = perChat * perDay * days;

  return (
    <div className="rounded-3xl bg-foreground p-8 text-background">
      <h3 className="text-xl font-semibold">Сколько можно заработать</h3>
      <label className="mt-6 block text-sm text-background/70">
        Консультаций в день: <b className="text-background">{perDay}</b>
        <input
          type="range"
          min={1}
          max={20}
          value={perDay}
          onChange={(e) => setPerDay(Number(e.target.value))}
          className="mt-2 w-full accent-[#c8795a]"
        />
      </label>
      <label className="mt-4 block text-sm text-background/70">
        Рабочих дней в месяц: <b className="text-background">{days}</b>
        <input
          type="range"
          min={4}
          max={30}
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="mt-2 w-full accent-[#c8795a]"
        />
      </label>
      <div className="mt-6 text-sm text-background/60">Ваш доход в месяц</div>
      <div className="text-4xl font-semibold">{tenge(month)}</div>
      <p className="mt-3 text-sm text-background/60">
        {tenge(perChat)} с каждой консультации ({Math.round(site.doctorShare * 100)}% от{" "}
        {tenge(site.price)}). Контрольные чаты и очные приёмы из чата сверху.
      </p>
    </div>
  );
}
