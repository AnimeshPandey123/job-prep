import type { Lane, LaneId, SignalId } from "./types";

export const lanes: Lane[] = [
  {
    id: "screen",
    weekday: 0,
    short: "Screen",
    name: "Hiring manager screen",
    minutesLabel: "About 20 minutes",
    why: "The recruiter screen gets you into the loop. The hiring manager screen decides whether you belong in it at senior. It is behavioral in shape and practical in content: the scope you have owned, how you trade off, and whether they can picture you on the team. A strong one feels like a working session. A polished speech feels like a performance.",
    how: "Speak. One concrete piece of work. Then stop and leave room for the interruption.",
    sourceLabel: "Formation, recruiter and hiring manager screens",
    sourceUrl:
      "https://formation.dev/blog/a-guide-to-swe-recruiter-screens-and-hiring-manager-interviews",
  },
  {
    id: "coding",
    weekday: 1,
    short: "Coding",
    name: "Coding, assistant closed",
    minutesLabel: "30 minutes",
    why: "Teams that hire with agents still keep a round where the assistant is closed. Applied Intuition kept a 45-minute coding phone screen for that reason: you still own every line that lands in the repo. The useful signal is a practical problem you clarify, test, and talk through.",
    how: "Say the key, the test, and the failure out loud. Then listen to whether a teammate could follow it.",
    sourceLabel: "Applied Intuition, hiring in the age of agents",
    sourceUrl:
      "https://www.appliedintuition.com/engineering-blog/hiring-engineers-age-of-agents",
  },
  {
    id: "design",
    weekday: 2,
    short: "Design",
    name: "System design",
    minutesLabel: "35 minutes",
    why: "Senior loops are design-heavy. PostHog's technical screen is an open-ended hour: they want the reason you picked a tool, the user on the other end, and what changes when the requirement moves. A senior answer sets the constraints, rejects an option out loud, and goes deep on one failure. A diagram of boxes does not survive the first follow-up.",
    how: "Set numbers and users first. Pick one path. Spend the last third on failure, rollout, or cost.",
    sourceLabel: "PostHog engineering technical screen",
    sourceUrl:
      "https://posthog.com/handbook/people/hiring-process/engineering-tech-screen",
  },
  {
    id: "behavioral",
    weekday: 3,
    short: "Evidence",
    name: "Behavioral evidence",
    minutesLabel: "12 minutes",
    why: "Hiring managers ask for a disagreement, a scope cut, a production mistake, and someone you made faster. They score specificity and what you would do differently. These rounds stay free of AI on purpose. An answer that cannot name your decision is a mid-level answer, whatever the title on the CV.",
    how: "Use a real project from the story bank. If a number is not one you can defend, leave it out.",
    sourceLabel: "Dover, how to hire an engineer",
    sourceUrl: "https://www.dover.com/hiring-guides/how-to-hire-engineers",
  },
  {
    id: "judgment",
    weekday: 4,
    short: "Review",
    name: "Code judgment",
    minutesLabel: "15 minutes",
    why: "Jane Street has been moving interviews toward design and toward verifying the quality and intention of code, including code a model produced. Fluent code that nobody reviewed is the failure mode teams are hiring against. This round is a pull request. You are the senior on it.",
    how: "Lead with risk, not style. Say what you would block, what you would ask, and what you would let ship.",
    sourceLabel: "Jane Street, interviews are changing",
    sourceUrl:
      "https://blog.janestreet.com/software-engineering-interviews-are-changing-a-little/",
  },
  {
    id: "agents",
    weekday: 5,
    short: "Agents",
    name: "Working with an agent",
    minutesLabel: "20 minutes",
    why: "DoorDash replaced a traditional coding round with a 60-minute session in your own editor, assistant on, and scores how you orient, verify, debug, manage scope, and explain tradeoffs. Cerebras expects the same in designated rounds: frame the task, check the output, keep the ownership. Elicit treats unreviewed generated code as a red flag. Nobody is scoring you on a secret prompting phrase.",
    how: "Write the loop you would narrate on a shared screen. What you hand over, what you run yourself, when you stop.",
    sourceLabel: "DoorDash, rebuilding interviews around AI",
    sourceUrl:
      "https://careersatdoordash.com/blog/doordash-is-rebuilding-its-engineering-interviews-around-ai/",
  },
  {
    id: "demo",
    weekday: 6,
    short: "Demo",
    name: "Demo and deep dive",
    minutesLabel: "12 minutes",
    why: "Applied Intuition ends the onsite with a demo of what you built and a plain account of what you would do differently. Senior project deep dives are the same muscle: your decision, the alternative you rejected, the result, and the scar. Saturday is that, short, out loud.",
    how: "Six minutes of explanation, then the honest revision. No new features invented for the room.",
    sourceLabel: "Applied Intuition, hiring in the age of agents",
    sourceUrl:
      "https://www.appliedintuition.com/engineering-blog/hiring-engineers-age-of-agents",
  },
];

export const laneById: Record<LaneId, Lane> = Object.fromEntries(
  lanes.map((lane) => [lane.id, lane]),
) as Record<LaneId, Lane>;

export const laneByWeekday: Record<number, Lane> = Object.fromEntries(
  lanes.map((lane) => [lane.weekday, lane]),
) as Record<number, Lane>;

export const signals: Record<
  SignalId,
  { name: string; meaning: string }
> = {
  clarify: {
    name: "Clarify",
    meaning: "You slowed down and named the unknowns before solving.",
  },
  tradeoff: {
    name: "Tradeoff",
    meaning: "You compared two options and picked one, including the cost.",
  },
  ownership: {
    name: "Ownership",
    meaning: "You said what you decided, separate from what the team did.",
  },
  evidence: {
    name: "Evidence",
    meaning: "A real system, a real constraint, and an outcome you can stand behind.",
  },
  verify: {
    name: "Verify",
    meaning: "You checked the result. You did not trust the first output.",
  },
  communicate: {
    name: "Communicate",
    meaning: "Someone else could follow the thread without rescuing you.",
  },
  production: {
    name: "Production",
    meaning: "Failure, security, rollout, or operations showed up without being asked.",
  },
  scope: {
    name: "Scope",
    meaning: "You cut or sequenced the work on purpose.",
  },
};

export const sources: { title: string; url: string; note: string }[] = [
  {
    title: "Applied Intuition — Hiring engineers for the age of agents",
    url: "https://www.appliedintuition.com/engineering-blog/hiring-engineers-age-of-agents",
    note: "No-AI coding screen stays. Onsite is a design conversation, then a prototype built with any model, then a demo of the decisions.",
  },
  {
    title: "DoorDash — Rebuilding engineering interviews around AI",
    url: "https://careersatdoordash.com/blog/doordash-is-rebuilding-its-engineering-interviews-around-ai/",
    note: "A 60-minute working session in your own editor. Scored on orientation, verification, debugging, scope, and tradeoffs.",
  },
  {
    title: "Cerebras — AI-native engineering interviews",
    url: "https://www.cerebras.ai/blog/hiring-engineers-for-an-ai-native-world",
    note: "Realistic tasks with ambiguity. In designated rounds AI is expected. The score is ownership, not a prompting style.",
  },
  {
    title: "Jane Street — Interviews are changing (a little)",
    url: "https://blog.janestreet.com/software-engineering-interviews-are-changing-a-little/",
    note: "Less code-writing. More design, and more verifying the quality and intention of code, including code from a model.",
  },
  {
    title: "Elicit — Engineering interviews in the era of agents",
    url: "https://roche.elicit.com/blog/engineering-interviews-in-the-era-of-agents",
    note: "Prioritisation, decision quality, risk, and steering. Unreviewed generated code is a red flag. Behavioral stays unaided.",
  },
  {
    title: "PostHog — Preparing for the technical screen",
    url: "https://posthog.com/handbook/people/hiring-process/engineering-tech-screen",
    note: "Slow down, say why, name the user, and mark what is direct experience versus what you are inferring.",
  },
  {
    title: "Formation — Recruiter and hiring manager interviews",
    url: "https://formation.dev/blog/a-guide-to-swe-recruiter-screens-and-hiring-manager-interviews",
    note: "At senior, the hiring manager is listening for scope, conflict, mentoring, and whether the hour felt like working together.",
  },
  {
    title: "Dover — How to hire an engineer",
    url: "https://www.dover.com/hiring-guides/how-to-hire-engineers",
    note: "The repeated questions: a technical disagreement, a scope cut, a production mistake, and what you personally did.",
  },
];
