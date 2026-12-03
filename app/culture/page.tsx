import type { Metadata } from "next";
import { lanes, sources } from "@/lib/culture";

export const metadata: Metadata = {
  title: "Culture",
};

const weekday = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function CulturePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 md:px-8 md:py-14">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime">
        Why the week looks like this
      </p>
      <h1 className="mt-3 font-serif text-5xl leading-tight">
        The loop senior engineers are actually sitting.
      </h1>
      <div className="mt-6 space-y-5 text-lg leading-8 text-muted">
        <p>
          Product companies have split the technical interview in two. One round still has the
          assistant closed, because you own every line that lands in the repo. Another round has
          the assistant open, in your own editor, and the score is whether you can steer it:
          orient, constrain, verify, and stop. Design did not leave. Behavioral did not become a
          personality test.
        </p>
        <p>
          Loop gives you one of those rounds each day. The material is your work: Joey, Gecko,
          ReelLife, Mercor, Red Airship, Hazesoft, and the dissertation, labelled as research.
          The score you save is the same kind of note an interviewer writes afterwards.
        </p>
      </div>

      <ol className="mt-12 space-y-10">
        {lanes.map((lane) => (
          <li key={lane.id} className="border-t border-line pt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
              {weekday[lane.weekday]} · {lane.minutesLabel}
            </p>
            <h2 className="mt-2 font-serif text-3xl">{lane.name}</h2>
            <p className="mt-3 text-base leading-7">{lane.why}</p>
            <p className="mt-3 text-sm leading-6 text-muted">{lane.how}</p>
            <a
              href={lane.sourceUrl}
              className="mt-3 inline-block text-sm text-lime"
              target="_blank"
              rel="noreferrer"
            >
              {lane.sourceLabel}
            </a>
          </li>
        ))}
      </ol>

      <section className="mt-16 border-t border-line pt-8">
        <h2 className="font-serif text-3xl">Where this reading comes from</h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          Public hiring write-ups, read for how the round is run and what is scored. The weekday
          plan is a practice schedule built from those write-ups, current as of December 2026. It
          is not a claim that every company runs every round.
        </p>
        <ul className="mt-6 space-y-5">
          {sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} className="text-lime" target="_blank" rel="noreferrer">
                {source.title}
              </a>
              <p className="mt-1 text-sm leading-6 text-muted">{source.note}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
