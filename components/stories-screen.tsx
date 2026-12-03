"use client";

import Link from "next/link";
import { formatShort, parseDay } from "@/lib/dates";
import { stories } from "@/lib/stories";
import { useAttempts } from "@/lib/use-attempts";
import { useIsClient } from "@/lib/use-client";

export function StoriesScreen() {
  const isClient = useIsClient();
  const { attempts } = useAttempts();

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime">Story bank</p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-tight">
        Only say what you can defend.
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
        These are taken from your CV. The traps are the places a hiring manager will press. If a
        number is not on the card, it does not belong in the answer unless you remember how it was
        measured.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {stories.map((story) => {
          const related = (attempts ?? []).filter((attempt) => attempt.drillId === story.drillId);
          const latest = related[0];
          return (
            <article key={story.id} className="flex flex-col border border-line bg-panel p-6">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                  {story.where} · {story.when}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-lime">
                  {!isClient ? "" : latest ? formatShort(parseDay(latest.day)) : "Cold"}
                </p>
              </div>
              <h2 className="mt-3 font-serif text-3xl leading-tight">{story.title}</h2>
              <p className="mt-3 text-sm leading-6 text-paper">{story.claim}</p>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
                {story.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <div className="mt-5 border-t border-line pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ember">
                  Do not upgrade this
                </p>
                <ul className="mt-2 space-y-2 text-sm leading-6 text-muted">
                  {story.traps.map((trap) => (
                    <li key={trap}>{trap}</li>
                  ))}
                </ul>
              </div>
              <Link
                href={`/train/${story.drillId}`}
                className="mt-6 inline-flex self-start rounded-full bg-lime px-4 py-2 text-sm font-medium text-ink hover:bg-[#e9ff8a]"
              >
                Practice this story
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
