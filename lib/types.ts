import type { SpeakingStats } from "./speaking";

export type LaneId =
  | "screen"
  | "coding"
  | "design"
  | "behavioral"
  | "judgment"
  | "agents"
  | "demo";

export type SignalId =
  | "clarify"
  | "tradeoff"
  | "ownership"
  | "evidence"
  | "verify"
  | "communicate"
  | "production"
  | "scope";

export type RubricItem = {
  id: SignalId;
  label: string;
  strong: string;
};

export type Drill = {
  id: string;
  lane: LaneId;
  title: string;
  minutes: number;
  storyId?: string;
  prompt: string;
  setup: string[];
  probes: string[];
  code?: string;
  codeLabel?: string;
  rubric: RubricItem[];
  debrief: string[];
};

export type Story = {
  id: string;
  drillId: string;
  title: string;
  where: string;
  when: string;
  claim: string;
  facts: string[];
  traps: string[];
};

export type Attempt = {
  id: string;
  drillId: string;
  lane: LaneId;
  day: string;
  completedAt: string;
  elapsedSec: number;
  notes: string;
  scores: Partial<Record<SignalId, number>>;
  reflection: string;
  hasAudio?: boolean;
  speaking?: SpeakingStats;
};

export type Lane = {
  id: LaneId;
  weekday: number;
  short: string;
  name: string;
  minutesLabel: string;
  why: string;
  how: string;
  sourceLabel: string;
  sourceUrl: string;
};
