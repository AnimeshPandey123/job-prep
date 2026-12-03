"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { lanes } from "@/lib/culture";
import { drills } from "@/lib/drills";
import type { LaneId } from "@/lib/types";

export function LibraryScreen() {
  const [lane, setLane] = useState<LaneId | "all">("all");
  const visible = useMemo(
    () => (lane === "all" ? drills : drills.filter((drill) => drill.lane === lane)),
    [lane],
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime">Library</p>
      <h1 className="mt-3 max-w-2xl font-serif text-5xl leading-tight">
        Every rep, when today is the wrong one.
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
        The weekday picks a lane. The week picks which rep inside it. Use this when you want a
        second pass, or a lane you skipped.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <FilterChip active={lane === "all"} onClick={() => setLane("all")}>
          All
        </FilterChip>
        {lanes.map((item) => (
          <FilterChip
            key={item.id}
            active={lane === item.id}
            onClick={() => setLane(item.id)}
          >
            {item.short}
          </FilterChip>
        ))}
      </div>

      <ul className="mt-8 divide-y divide-line border-y border-line">
        {visible.map((drill) => {
          const meta = lanes.find((item) => item.id === drill.lane);
          return (
            <li key={drill.id} className="flex flex-wrap items-baseline justify-between gap-4 py-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                  {meta?.short} · {drill.minutes} min
                </p>
                <h2 className="mt-1 font-serif text-2xl">
                  <Link href={`/train/${drill.id}`} className="hover:text-lime">
                    {drill.title}
                  </Link>
                </h2>
              </div>
              <Link
                href={`/train/${drill.id}`}
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime"
              >
                Open
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] ${
        active ? "border-lime bg-lime text-ink" : "border-line text-muted hover:text-paper"
      }`}
    >
      {children}
    </button>
  );
}
