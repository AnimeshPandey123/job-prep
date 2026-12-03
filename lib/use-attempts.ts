"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  clearAttempts,
  getServerAttempts,
  loadAttempts,
  subscribeAttempts,
  upsertAttempt,
} from "./storage";
import type { Attempt } from "./types";

export function useAttempts() {
  const attempts = useSyncExternalStore(subscribeAttempts, loadAttempts, getServerAttempts);

  const save = useCallback((attempt: Attempt) => {
    upsertAttempt(attempt);
  }, []);

  const reset = useCallback(() => {
    clearAttempts();
  }, []);

  return { attempts, save, reset };
}
