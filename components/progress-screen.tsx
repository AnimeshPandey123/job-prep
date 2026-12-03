"use client";

import Link from "next/link";
import { SavedRecording } from "@/components/recording-player";
import { lanes, signals } from "@/lib/culture";
import { formatDay, formatShort, parseDay } from "@/lib/dates";
import { getDrill } from "@/lib/drills";
import {
  attemptAverage,
  countsByDay,
  heatmap,
  laneAverages,
  practicedLanes,
  signalAverages,
  streak,
} from "@/lib/progress";
import { useAttempts } from "@/lib/use-attempts";
import { useIsClient } from "@/lib/use-client";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  return `${Math.round(seconds / 60)} min`;
}

export function ProgressScreen() {
  const isClient = useIsClient();
  const { attempts, reset } = useAttempts();

  if (!isClient) {
    return <p className="px-5 py-16 text-muted md:px-8">Loading progress…</p>;
  }

  const today = new Date();

  const days = heatmap(today);
  const counts = countsByDay(attempts);
  const todayKey = formatDay(today);
  const byLane = laneAverages(attempts);
  const bySignal = signalAverages(attempts);
  const covered = practicedLanes(attempts, today);
  const currentStreak = streak(attempts, today);
  const recent = attempts.slice(0, 8);
  const weakest = bySignal.find((signal) => signal.count >= 2);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime">Progress</p>
      <h1 className="mt-3 font-serif text-5xl leading-tight">What the reps are showing.</h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat label="Streak" value={String(currentStreak)} detail={currentStreak === 1 ? "day" : "days"} />
        <Stat label="Reps saved" value={String(attempts.length)} detail="in this browser" />
        <Stat
          label="Lanes this week"
          value={`${covered.size}/7`}
          detail="A full loop is one of each"
        />
      </div>

      <section className="mt-10">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
          Last 16 weeks
        </h2>
        <div className="mt-4 flex gap-3">
          <div className="flex flex-col justify-between py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
            {weekdays.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
          <div className="grid grid-flow-col grid-rows-7 gap-1">
            {days.map((day) => {
              const count = counts.get(day) ?? 0;
              const future = day > todayKey;
              const tone = future
                ? "border border-line/70 bg-transparent"
                : count === 0
                  ? "bg-panel-2"
                  : count === 1
                    ? "bg-lime/35"
                    : count === 2
                      ? "bg-lime/70"
                      : "bg-lime";
              return (
                <span
                  key={day}
                  title={`${formatShort(parseDay(day))}: ${count} ${count === 1 ? "rep" : "reps"}`}
                  className={`h-3.5 w-3.5 ${tone}`}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
            This week’s lanes
          </h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {lanes.map((lane) => (
              <li key={lane.id} className="flex items-baseline justify-between py-3">
                <span className="font-serif text-2xl">{lane.name}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-lime">
                  {covered.has(lane.id) ? "Done" : "Open"}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
            Mean by lane
          </h2>
          {byLane.length === 0 ? (
            <p className="mt-4 text-sm leading-6 text-muted">
              Save a scored round and the means show up here.
            </p>
          ) : (
            <ul className="mt-4 space-y-4">
              {byLane.map((item) => {
                const lane = lanes.find((entry) => entry.id === item.lane);
                return (
                  <li key={item.lane}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span>{lane?.name}</span>
                      <span className="font-mono text-lime">
                        {item.average.toFixed(1)} · {item.count}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 bg-panel-2">
                      <div
                        className="h-full bg-lime"
                        style={{ width: `${(item.average / 4) * 100}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
          Signals across rounds
        </h2>
        {weakest ? (
          <p className="mt-4 max-w-2xl text-base leading-7">
            Lowest so far is {weakest.name.toLowerCase()}, at {weakest.average.toFixed(1)}.{" "}
            {signals[weakest.id].meaning}
          </p>
        ) : (
          <p className="mt-4 text-sm leading-6 text-muted">
            Two scored rounds on the same signal are enough to see a pattern.
          </p>
        )}
        <ul className="mt-6 space-y-4">
          {bySignal.map((signal) => (
            <li key={signal.id}>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span>{signal.name}</span>
                <span className="font-mono text-muted">
                  {signal.average.toFixed(1)} · {signal.count}
                </span>
              </div>
              <p className="text-sm text-faint">{signal.meaning}</p>
              <div className="mt-2 h-1.5 bg-panel-2">
                <div className="h-full bg-lime" style={{ width: `${(signal.average / 4) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
          Recent reps
        </h2>
        {recent.length === 0 ? (
          <p className="mt-4 text-sm leading-6 text-muted">
            Nothing saved yet.{" "}
            <Link href="/" className="text-lime">
              Today’s round
            </Link>{" "}
            is the first mark.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {recent.map((attempt) => {
              const drill = getDrill(attempt.drillId);
              const score = attemptAverage(attempt);
              return (
                <li key={attempt.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
                      {formatShort(parseDay(attempt.day))} · {formatDuration(attempt.elapsedSec)}
                      {attempt.speaking
                        ? ` · ${attempt.speaking.wpm} wpm · ${attempt.speaking.fillers} fillers`
                        : ""}
                    </p>
                    <Link href={`/train/${attempt.drillId}`} className="font-serif text-2xl hover:text-lime">
                      {drill?.title ?? attempt.drillId}
                    </Link>
                    {attempt.hasAudio ? (
                      <div className="mt-2">
                        <SavedRecording id={attempt.id} />
                      </div>
                    ) : null}
                  </div>
                  <span className="font-mono text-lime">
                    {score === null ? "–" : score.toFixed(1)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <button
        type="button"
        onClick={() => {
          if (window.confirm("Clear every saved rep in this browser?")) reset();
        }}
        className="mt-12 font-mono text-[11px] uppercase tracking-[0.16em] text-faint hover:text-ember"
      >
        Clear saved reps
      </button>
    </div>
  );
}

function Stat({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="border border-line bg-panel p-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">{label}</p>
      <p className="mt-2 font-serif text-5xl">{value}</p>
      <p className="mt-1 text-sm text-muted">{detail}</p>
    </div>
  );
}
