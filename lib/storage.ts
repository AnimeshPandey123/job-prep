import { clearRecordings } from "./recordings";
import type { Attempt } from "./types";

export const ATTEMPTS_KEY = "loop.attempts.v1";

const listeners = new Set<() => void>();
const serverAttempts: Attempt[] = [];

let snapshot: Attempt[] = serverAttempts;
let snapshotRaw: string | null | undefined = undefined;

export function getServerAttempts(): Attempt[] {
  return serverAttempts;
}

export function loadAttempts(): Attempt[] {
  if (typeof window === "undefined") return snapshot;
  const raw = window.localStorage.getItem(ATTEMPTS_KEY);
  if (raw === snapshotRaw) return snapshot;
  snapshotRaw = raw;
  snapshot = parseAttempts(raw);
  return snapshot;
}

export function subscribeAttempts(callback: () => void): () => void {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== ATTEMPTS_KEY && event.key !== null) return;
    snapshotRaw = undefined;
    callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function upsertAttempt(attempt: Attempt): Attempt[] {
  const next = [attempt, ...loadAttempts().filter((item) => item.id !== attempt.id)].sort(
    (a, b) => b.completedAt.localeCompare(a.completedAt),
  );
  const raw = JSON.stringify(next);
  window.localStorage.setItem(ATTEMPTS_KEY, raw);
  snapshot = next;
  snapshotRaw = raw;
  emit();
  return next;
}

export function clearAttempts(): void {
  window.localStorage.removeItem(ATTEMPTS_KEY);
  snapshot = [];
  snapshotRaw = null;
  emit();
  void clearRecordings();
}

function emit(): void {
  for (const listener of listeners) listener();
}

function parseAttempts(raw: string | null): Attempt[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isAttempt);
  } catch {
    return [];
  }
}

function isAttempt(value: unknown): value is Attempt {
  if (!value || typeof value !== "object") return false;
  const attempt = value as Partial<Attempt>;
  return (
    typeof attempt.id === "string" &&
    typeof attempt.drillId === "string" &&
    typeof attempt.lane === "string" &&
    typeof attempt.day === "string" &&
    typeof attempt.completedAt === "string" &&
    typeof attempt.elapsedSec === "number" &&
    typeof attempt.notes === "string" &&
    typeof attempt.reflection === "string" &&
    !!attempt.scores &&
    typeof attempt.scores === "object"
  );
}
