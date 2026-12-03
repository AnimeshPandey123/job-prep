import { addDays, formatDay, programWeekStart, startOfDay } from "./dates";
import { signals } from "./culture";
import type { Attempt, LaneId, SignalId } from "./types";

export function average(values: number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function attemptAverage(attempt: Attempt): number | null {
  return average(Object.values(attempt.scores).filter((score) => typeof score === "number"));
}

export function streak(attempts: Attempt[], today = new Date()): number {
  const days = new Set(attempts.map((attempt) => attempt.day));
  let cursor = startOfDay(today);
  if (!days.has(formatDay(cursor))) cursor = addDays(cursor, -1);
  let count = 0;
  while (days.has(formatDay(cursor))) {
    count += 1;
    cursor = addDays(cursor, -1);
  }
  return count;
}

export function heatmap(today = new Date(), weeks = 16): string[] {
  const end = startOfDay(today);
  const saturday = addDays(end, 6 - end.getDay());
  const start = addDays(saturday, -(weeks * 7 - 1));
  return Array.from({ length: weeks * 7 }, (_, index) =>
    formatDay(addDays(start, index)),
  );
}

export function countsByDay(attempts: Attempt[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const attempt of attempts) {
    counts.set(attempt.day, (counts.get(attempt.day) ?? 0) + 1);
  }
  return counts;
}

export function laneAverages(attempts: Attempt[]): { lane: LaneId; average: number; count: number }[] {
  const grouped = new Map<LaneId, number[]>();
  for (const attempt of attempts) {
    const score = attemptAverage(attempt);
    if (score === null) continue;
    const list = grouped.get(attempt.lane) ?? [];
    list.push(score);
    grouped.set(attempt.lane, list);
  }
  return [...grouped.entries()].map(([lane, scores]) => ({
    lane,
    average: average(scores) ?? 0,
    count: scores.length,
  }));
}

export function signalAverages(
  attempts: Attempt[],
): { id: SignalId; name: string; meaning: string; average: number; count: number }[] {
  const grouped = new Map<SignalId, number[]>();
  for (const attempt of attempts) {
    for (const [id, score] of Object.entries(attempt.scores)) {
      if (typeof score !== "number") continue;
      const signal = id as SignalId;
      const list = grouped.get(signal) ?? [];
      list.push(score);
      grouped.set(signal, list);
    }
  }
  return [...grouped.entries()]
    .map(([id, scores]) => ({
      id,
      name: signals[id].name,
      meaning: signals[id].meaning,
      average: average(scores) ?? 0,
      count: scores.length,
    }))
    .sort((a, b) => a.average - b.average);
}

export function practicedLanes(attempts: Attempt[], today = new Date()): Set<LaneId> {
  const start = formatDay(programWeekStart(today));
  const end = formatDay(addDays(programWeekStart(today), 6));
  const lanes = new Set<LaneId>();
  for (const attempt of attempts) {
    if (attempt.day >= start && attempt.day <= end) lanes.add(attempt.lane);
  }
  return lanes;
}
