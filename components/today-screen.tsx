"use client";

import Link from "next/link";
import { useState } from "react";
import { laneByWeekday } from "@/lib/culture";
import { addDays, formatDay, formatLong, programWeekStart } from "@/lib/dates";
import { drillForDate, laneForDate } from "@/lib/schedule";
import { useAttempts } from "@/lib/use-attempts";
import { useIsClient } from "@/lib/use-client";
import { streak } from "@/lib/progress";
import { Prose } from "./prose";

export function TodayScreen() {
  const isClient = useIsClient();
  const [offset, setOffset] = useState(0);
  const { attempts } = useAttempts();

  if (!isClient) {
    return <p className="px-5 py-16 text-muted md:px-8">Loading today’s round…</p>;
  }

  const today = new Date();

  const lane = laneForDate(today);
  const drill = drillForDate(today, offset);
  const weekStart = programWeekStart(today);
  const week = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));
  const loggedToday = (attempts ?? []).some(
    (attempt) => attempt.day === formatDay(today) && attempt.drillId === drill.id,
  );
  const currentStreak = streak(attempts, today);

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-10 md:px-8 md:py-14 lg:grid-cols-[minmax(0,1fr)_300px]">
      <section>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          {formatLong(today)}
        </p>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-lime">
          {lane.short} · {lane.name}
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-[1.02] text-paper md:text-6xl">
          {drill.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{lane.why}</p>

        <article className="mt-8 border border-line bg-panel p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
            <span>{drill.minutes} min</span>
            {loggedToday ? <span className="text-lime">Logged today</span> : null}
          </div>
          <p className="mt-4 text-sm leading-6 text-paper">{lane.how}</p>
          <Prose text={drill.prompt.split(/\n\n+/)[0]} className="mt-6 text-lg leading-8" />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/train/${drill.id}`}
              className="inline-flex items-center rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-ink hover:bg-[#e9ff8a]"
            >
              {loggedToday ? "Run it again" : "Start this round"}
            </Link>
            <button
              type="button"
              onClick={() => setOffset((value) => value + 1)}
              className="inline-flex items-center rounded-full border border-line px-5 py-2.5 text-sm text-paper hover:border-muted"
            >
              Different rep in this lane
            </button>
          </div>
        </article>
      </section>

      <aside className="space-y-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
            This week
          </p>
          <ol className="mt-4 space-y-2">
            {week.map((day) => {
              const dayLane = laneByWeekday[day.getDay()];
              const isToday = formatDay(day) === formatDay(today);
              const done = (attempts ?? []).some(
                (attempt) => attempt.day === formatDay(day) && attempt.lane === dayLane.id,
              );
              return (
                <li
                  key={formatDay(day)}
                  className={`flex items-baseline justify-between gap-4 border-b border-line py-2 ${
                    isToday ? "text-paper" : "text-muted"
                  }`}
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                    {day.toLocaleDateString("en-GB", { weekday: "short" })}
                  </span>
                  <span className="flex-1 font-serif text-xl">{dayLane.short}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-lime">
                    {done ? "Done" : isToday ? "Now" : ""}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="border border-line bg-panel p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">Streak</p>
          <p className="mt-2 font-serif text-5xl text-paper">
            {currentStreak}
            <span className="ml-2 font-sans text-base text-muted">
              {currentStreak === 1 ? "day" : "days"}
            </span>
          </p>
          <p className="mt-3 text-sm leading-6 text-muted">
            Scores stay in this browser. A day counts once you save a round.
          </p>
        </div>
      </aside>
    </div>
  );
}
