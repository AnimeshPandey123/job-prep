"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RecordingPlayer } from "@/components/recording-player";
import { TranscriptText } from "@/components/transcript-text";
import { Prose } from "@/components/prose";
import { laneById } from "@/lib/culture";
import { formatDay } from "@/lib/dates";
import { getDrill } from "@/lib/drills";
import { saveRecording } from "@/lib/recordings";
import { getStory } from "@/lib/stories";
import { fillerNote, paceNote, pauseNote } from "@/lib/speaking";
import { useAttempts } from "@/lib/use-attempts";
import { micMessage, openRecorder, withDuration, type Take } from "@/lib/use-recorder";
import type { SignalId } from "@/lib/types";

const marks = [
  { score: 1, label: "Missed" },
  { score: 2, label: "Partial" },
  { score: 3, label: "Solid" },
  { score: 4, label: "Senior" },
];

function clock(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export function TrainingGround({ drillId }: { drillId: string }) {
  const drill = getDrill(drillId);
  const { save } = useAttempts();
  const [phase, setPhase] = useState<"brief" | "live" | "score" | "saved">("brief");
  const [elapsed, setElapsed] = useState(0);
  const [scores, setScores] = useState<Partial<Record<SignalId, number>>>({});
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [arming, setArming] = useState(false);
  const [level, setLevel] = useState(0);
  const [liveText, setLiveText] = useState("");
  const [interim, setInterim] = useState("");
  const [take, setTake] = useState<Take | null>(null);
  const startedAt = useRef<number | null>(null);
  const attemptId = useRef<string | null>(null);
  const handleRef = useRef<Awaited<ReturnType<typeof openRecorder>> | null>(null);
  const mounted = useRef(true);
  if (attemptId.current === null) attemptId.current = crypto.randomUUID();

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      const handle = handleRef.current;
      handleRef.current = null;
      if (!handle) return;
      void handle.stop().then((recorded) => URL.revokeObjectURL(recorded.url)).catch(() => {});
    };
  }, []);

  useEffect(() => {
    return () => {
      if (take?.url) URL.revokeObjectURL(take.url);
    };
  }, [take]);

  useEffect(() => {
    if (phase !== "live") return;
    const id = window.setInterval(() => {
      if (startedAt.current) {
        setElapsed(Math.floor((Date.now() - startedAt.current) / 1000));
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [phase]);

  if (!drill) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        <h1 className="font-serif text-4xl">That round is not in the library.</h1>
        <Link href="/library" className="mt-6 inline-block text-lime">
          Browse the library
        </Link>
      </div>
    );
  }

  const lane = laneById[drill.lane];
  const story = drill.storyId ? getStory(drill.storyId) : undefined;
  const budget = drill.minutes * 60;
  const overtime = elapsed > budget;
  const scored = Object.values(scores);
  const mean =
    scored.length === 0 ? null : scored.reduce((sum, score) => sum + score, 0) / scored.length;
  const spoken = [liveText, interim].filter(Boolean).join(" ");

  async function begin() {
    setError("");
    setNotice("");
    setArming(true);
    setLiveText("");
    setInterim("");
    try {
      const handle = await openRecorder(
        (value) => {
          if (mounted.current) setLevel(value);
        },
        (transcript, interimText) => {
          if (!mounted.current) return;
          setLiveText(transcript);
          setInterim(interimText);
        },
        (message) => {
          if (mounted.current) setNotice(message);
        },
      );
      handleRef.current = handle;
      startedAt.current = Date.now();
      setElapsed(0);
      setPhase("live");
    } catch (caught) {
      setError(micMessage(caught));
    } finally {
      if (mounted.current) setArming(false);
    }
  }

  async function finish() {
    const handle = handleRef.current;
    handleRef.current = null;
    if (!handle) return;
    const seconds = startedAt.current
      ? Math.max(1, Math.floor((Date.now() - startedAt.current) / 1000))
      : Math.max(1, elapsed);
    try {
      const recorded = withDuration(await handle.stop(), seconds);
      if (!mounted.current) {
        URL.revokeObjectURL(recorded.url);
        return;
      }
      setElapsed(seconds);
      setTake(recorded);
      setLiveText(recorded.transcript);
      setInterim("");
      setPhase("score");
    } catch (caught) {
      if (mounted.current) {
        setError(micMessage(caught));
        setPhase("brief");
      }
    }
  }

  async function persist() {
    const missing = drill!.rubric.some((item) => scores[item.id] === undefined);
    if (missing) {
      setError("Score every signal before you look at the debrief.");
      return;
    }
    if (!take) {
      setError("Record an answer before you save it.");
      return;
    }
    setError("");
    if (!attemptId.current) attemptId.current = crypto.randomUUID();
    let hasAudio = false;
    try {
      await saveRecording(attemptId.current, take.blob);
      hasAudio = true;
    } catch {
      setError("The words were saved. The audio file was not.");
    }
    save({
      id: attemptId.current,
      drillId: drill!.id,
      lane: drill!.lane,
      day: formatDay(new Date()),
      completedAt: new Date().toISOString(),
      elapsedSec: elapsed,
      notes: take.transcript,
      scores,
      reflection: "",
      hasAudio,
      speaking: take.stats,
    });
    setPhase("saved");
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-12">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime">
            {lane.short} · {lane.name}
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-tight md:text-5xl">{drill.title}</h1>
        </div>
        <div className="text-right">
          <p
            className={`font-mono text-4xl tabular-nums ${overtime ? "text-ember" : "text-paper"}`}
            aria-live="polite"
          >
            {clock(elapsed)}
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
            {overtime ? "Over " : "Budget "}
            {drill.minutes}:00
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <Prose text={drill.prompt} className="text-lg leading-8" />

          {drill.code ? (
            <figure className="mt-8">
              <figcaption className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                {drill.codeLabel ?? "Code"}
              </figcaption>
              <pre className="mt-3 overflow-x-auto border border-line bg-ink p-4 font-mono text-sm leading-6 text-paper">
                {drill.code}
              </pre>
            </figure>
          ) : null}

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                How to run it
              </h2>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-muted">
                {drill.setup.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                They will ask
              </h2>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-paper">
                {drill.probes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {story ? (
            <p className="mt-8 border-l-2 border-lime pl-4 text-sm leading-6 text-muted">
              Facts you can stand on are in the{" "}
              <Link href="/stories" className="text-lime">
                {story.title}
              </Link>{" "}
              card. If a detail is not there, and you cannot remember it, leave it out.
            </p>
          ) : null}

          {phase === "live" ? (
            <div className="mt-8 border border-line bg-panel p-5" aria-live="polite">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime">Live</p>
              <p className="mt-3 text-lg leading-8">
                {spoken || <span className="text-faint">Listening… start the answer.</span>}
              </p>
            </div>
          ) : null}
        </div>

        <div className="lg:sticky lg:top-6 lg:self-start">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">Speak</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            Say the answer. You hear the recording afterwards, and the words show up as you talk.
          </p>
          {phase === "live" ? <Level level={level} /> : null}
          <div className="mt-4 flex flex-wrap gap-3">
            {phase !== "live" ? (
              <button
                type="button"
                onClick={() => void begin()}
                disabled={arming}
                className="rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-ink hover:bg-[#e9ff8a] disabled:opacity-60"
              >
                {arming ? "Opening microphone…" : take ? "Say it again" : "Start speaking"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void finish()}
                className="rounded-full bg-ember px-5 py-2.5 text-sm font-medium text-ink"
              >
                Stop and listen
              </button>
            )}
            <Link
              href="/"
              className="rounded-full border border-line px-5 py-2.5 text-sm text-paper hover:border-muted"
            >
              Back to today
            </Link>
          </div>
          {error ? <p className="mt-4 text-sm leading-6 text-ember">{error}</p> : null}
          {notice ? <p className="mt-4 text-sm leading-6 text-muted">{notice}</p> : null}
        </div>
      </div>

      {take && phase !== "live" ? (
        <section className="mt-12 border-t border-line pt-10">
          <h2 className="font-serif text-3xl">Listen before you score</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Play it once without reading. Then look at the fillers, marked in orange.
          </p>
          <div className="mt-6">
            <RecordingPlayer src={take.url} />
          </div>
          <div className="mt-6">
            {take.transcript ? (
              <TranscriptText text={take.transcript} />
            ) : (
              <p className="text-muted">
                No words came through. The recording is still here. Transcription runs in Chrome or
                Edge while you speak, and it needs a network connection.
              </p>
            )}
          </div>
          <ul className="mt-6 space-y-2 text-sm leading-6 text-paper">
            <li>{paceNote(take.stats)}</li>
            <li>{fillerNote(take.stats)}</li>
            <li>{pauseNote(take.stats.pauses)}</li>
          </ul>
        </section>
      ) : null}

      {phase === "score" || phase === "saved" ? (
        <section className="mt-12 border-t border-line pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl">Score it the way they write it up</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                1 is a miss. 4 is a senior answer under a follow-up. Be stricter than you feel.
              </p>
            </div>
            <p className="font-mono text-sm text-lime">
              {mean === null ? "No scores yet" : `Mean ${mean.toFixed(1)} / 4`}
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {drill.rubric.map((item) => (
              <fieldset key={item.id} className="border border-line bg-panel p-5">
                <legend className="px-1 font-mono text-[11px] uppercase tracking-[0.16em] text-lime">
                  {item.label}
                </legend>
                <p className="mt-2 text-sm leading-6 text-muted">A 4 sounds like: {item.strong}</p>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {marks.map((mark) => {
                    const selected = scores[item.id] === mark.score;
                    return (
                      <button
                        key={mark.score}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setScores((current) => ({ ...current, [item.id]: mark.score }))
                        }
                        className={`rounded-full border px-3 py-2 text-sm ${
                          selected
                            ? "border-lime bg-lime text-ink"
                            : "border-line text-paper hover:border-muted"
                        }`}
                      >
                        {mark.score} {mark.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          {error ? <p className="mt-4 text-sm text-ember">{error}</p> : null}

          <button
            type="button"
            onClick={() => void persist()}
            className="mt-6 rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-ink hover:bg-[#e9ff8a]"
          >
            {phase === "saved" ? "Update this rep" : "Save and show the debrief"}
          </button>
        </section>
      ) : null}

      {phase === "saved" ? (
        <section className="mt-10 border border-lime/40 bg-panel p-6 md:p-8">
          <h2 className="font-serif text-3xl">Debrief</h2>
          <ul className="mt-4 space-y-4 text-base leading-7">
            {drill.debrief.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link href="/progress" className="text-lime">
              See progress
            </Link>
            <Link href="/library" className="text-muted hover:text-paper">
              Another round
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}

function Level({ level }: { level: number }) {
  return (
    <div className="mt-4 flex h-12 items-end gap-1" aria-hidden="true">
      {Array.from({ length: 16 }, (_, index) => {
        const lit = level >= index / 16;
        return (
          <span
            key={index}
            className={`w-1.5 rounded-sm ${lit ? "bg-lime" : "bg-panel-2"}`}
            style={{ height: `${18 + index * 5}%` }}
          />
        );
      })}
    </div>
  );
}
