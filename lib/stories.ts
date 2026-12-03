import type { Story } from "./types";

export const stories: Story[] = [
  {
    id: "joey",
    drillId: "beh-safety",
    title: "Clinical intake, with a human still accountable",
    where: "Joey AI · ASquared",
    when: "2025–2026",
    claim:
      "You led an AI clinical intake from an ambiguous clinical conversation to a multi-stage workflow that keeps a person accountable for the summary.",
    facts: [
      "Discovery with clinical stakeholders on safety and conversational requirements.",
      "A multi-stage LLM workflow that keeps context across stages, extracts structured clinical data, and drafts a clinician-ready summary.",
      "Google Cloud Model Armor integrated as a safety guardrail, plus patterns for human-accountable AI use in a regulated context.",
      "Stack around it includes TypeScript, Next.js, Python, FastAPI, PostgreSQL, and Supabase.",
    ],
    traps: [
      "Do not claim you trained a medical model, or that the assistant diagnoses.",
      "Model Armor is a Google product you integrated. It is not a guardrail system you invented.",
      "Do not invent an accuracy percentage. If you measured something, say what you measured. If you did not, say what you watched instead.",
    ],
  },
  {
    id: "gecko",
    drillId: "beh-scope",
    title: "Energy advice from other people's systems",
    where: "Gecko AI · ASquared",
    when: "2025–2026",
    claim:
      "You built an energy optimisation platform by integrating inverter, tariff, weather, and solar data, and you can defend what you integrated instead of building.",
    facts: [
      "Integrations include GivEnergy, Octopus Energy, weather forecasting, and solar generation data.",
      "The product analyses household usage, battery charging, consumption, tariff recommendations, and cost-saving estimates.",
      "ASquared's wider delivery included judging build-versus-integrate across six or more external services.",
    ],
    traps: [
      "Do not imply you own the energy hardware or the tariff engine.",
      "A savings estimate needs the assumption behind it. If you cannot say the assumption, do not say the number.",
    ],
  },
  {
    id: "reellife",
    drillId: "beh-reellife",
    title: "A care app that has to work on a tablet at home",
    where: "ReelLife Conversations · ASquared",
    when: "2025–2026",
    claim:
      "You led a tablet-first dementia care app: secure APIs, authentication, and one monorepo for mobile, web, and backend.",
    facts: [
      "React Native with Expo, aimed at a tablet in a care setting.",
      "Secure backend services, REST APIs, and authentication.",
      "A shared monorepo for mobile, web, and backend.",
    ],
    traps: [
      "Do not turn a care product into a growth story. The user is a household under strain.",
      "If you did not sit with carers yourself, say who did, and what you changed because of it.",
    ],
  },
  {
    id: "mercor",
    drillId: "beh-mercor",
    title: "Judging agents against real engineering work",
    where: "Mercor · contract",
    when: "May 2025 – Sep 2025",
    claim:
      "You evaluated coding agents in Cursor on real tasks, and you built the tests around the evaluation pipelines rather than trusting a green run.",
    facts: [
      "Docker-based development environments across repositories, aimed at local and production parity.",
      "Pytest suites taken to full coverage on AI evaluation pipelines, including edge cases and integration flows.",
      "You assessed agent output for quality, correctness, reasoning, and whether it was ready for production.",
      "You wrote the docs for environments, testing, and deployment so the next person could run them.",
    ],
    traps: [
      "Full coverage is not the same as a meaningful test. Be ready to name one assertion that would have caught a bad agent.",
      "This was a contract. Do not narrate it as if you owned Mercor's product strategy.",
    ],
  },
  {
    id: "cicd",
    drillId: "beh-cicd",
    title: "Deploys from an hour to five minutes",
    where: "Red Airship",
    when: "2022–2024",
    claim:
      "You put client delivery on Docker-based CI/CD and cut a deploy from about an hour to about five minutes.",
    facts: [
      "Deployment time fell from approximately one hour to five minutes.",
      "AWS in the picture: EC2, RDS, S3, and CodeCommit.",
      "You also upgraded React, Next.js, Vue, and Drupal apps, and you interviewed candidates.",
    ],
    traps: [
      "Five minutes is a pipeline time, not a lead time from idea to customer. Keep the claim that narrow.",
      "Be ready for: what was the hour spent on, what did you delete, and what broke the first week.",
    ],
  },
  {
    id: "latency",
    drillId: "beh-latency",
    title: "The query that was the product",
    where: "Hazesoft",
    when: "2020–2022",
    claim:
      "You cut latency about 95 percent, down to 500ms, by changing queries and caching, while moving work off a monolith onto containerised services.",
    facts: [
      "About a 95 percent latency reduction, response times down to 500ms, from SQL and caching work.",
      "Python, PHP, MySQL, Redis, and Elasticsearch in that platform.",
      "A move from legacy monoliths to containerised microservices with Docker.",
      "On Lugmety: Laravel and Python services, MySQL work, third-party integrations, PHPUnit and TDD.",
    ],
    traps: [
      "They will ask what the query was, what the cache key was, and what went stale. If you remember the shape and not the table names, say so.",
      "95 percent is on your CV. Only say it if you can describe the before and after measurement.",
    ],
  },
  {
    id: "mentoring",
    drillId: "beh-mentor",
    title: "Making the next engineer faster",
    where: "ASquared, Red Airship, Hazesoft",
    when: "2020–2026",
    claim:
      "You have mentored through review and you have interviewed candidates. The senior version of that story is a specific person who got faster, not a mood about liking to mentor.",
    facts: [
      "Code review and technical discussions are part of the ASquared, Red Airship, and Hazesoft writeups.",
      "At Red Airship and Hazesoft you interviewed candidates and reviewed coding assessments.",
      "At Mercor you wrote environment and testing docs for onboarding.",
    ],
    traps: [
      "Do not claim a manager title you did not have.",
      "Pick one person and one change in their work. If you cannot name the change, this story is not ready.",
    ],
  },
  {
    id: "dissertation",
    drillId: "beh-research",
    title: "A research system, labelled as research",
    where: "MSc dissertation · Wolverhampton",
    when: "2025",
    claim:
      "You built a multi-agent investment analysis system and compared its decisions with a backtest. It is research, and you can say exactly where it is not a product.",
    facts: [
      "Agents for news, technical indicators, sentiment, risk, and a buy, sell, or hold recommendation.",
      "Pipelines over historical market data, news, and Qdrant for retrieval.",
      "Backtesting with VectorBT so a recommendation could be compared with market outcomes.",
      "Python, LangChain, Ollama, Qdrant, PostgreSQL, TA-Lib.",
    ],
    traps: [
      "Do not describe this as a fund, a production trading system, or client work.",
      "A backtest is not live performance. Say what the backtest could not see.",
    ],
  },
];

export function getStory(id: string): Story | undefined {
  return stories.find((story) => story.id === id);
}
