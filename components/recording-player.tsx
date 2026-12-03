"use client";

import { useEffect, useRef, useState } from "react";
import { getRecording } from "@/lib/recordings";

export function RecordingPlayer({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const probing = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void audio.play();
    else audio.pause();
  }

  function seek(next: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = next;
    setTime(next);
  }

  function measure(audio: HTMLAudioElement) {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setDuration(audio.duration);
      return;
    }
    if (audio.readyState < 1 || probing.current) return;
    // MediaRecorder leaves the length out of the file. Seeking to the end makes the browser measure it.
    probing.current = true;
    const finish = () => {
      audio.removeEventListener("timeupdate", finish);
      const measured = audio.duration;
      probing.current = false;
      audio.currentTime = 0;
      setTime(0);
      if (Number.isFinite(measured) && measured > 0) setDuration(measured);
    };
    audio.addEventListener("timeupdate", finish);
    audio.currentTime = 1e101;
  }

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const run = () => measure(audio);
    audio.addEventListener("loadedmetadata", run);
    if (audio.readyState >= 1) queueMicrotask(run);
    return () => audio.removeEventListener("loadedmetadata", run);
  }, [src]);

  return (
    <div className="flex flex-wrap items-center gap-4">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={() => {
          if (probing.current) return;
          setTime(audioRef.current?.currentTime ?? 0);
        }}
      />
      <button
        type="button"
        onClick={toggle}
        className="rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-ink hover:bg-[#e9ff8a]"
      >
        {playing ? "Pause" : "Play it back"}
      </button>
      <label className="flex min-w-48 flex-1 items-center gap-3 text-sm text-muted">
        <span className="font-mono tabular-nums">{clock(time)}</span>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(time, duration || 0)}
          aria-label="Recording position"
          onChange={(event) => seek(Number(event.target.value))}
          className="w-full accent-lime"
        />
        <span className="font-mono tabular-nums">{clock(duration)}</span>
      </label>
    </div>
  );
}

export function SavedRecording({ id }: { id: string }) {
  const [src, setSrc] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (!src) return;
    return () => URL.revokeObjectURL(src);
  }, [src]);

  async function load() {
    const blob = await getRecording(id);
    if (!blob) {
      setMissing(true);
      return;
    }
    setSrc(URL.createObjectURL(blob));
  }

  if (missing) return <span className="text-sm text-faint">No recording saved</span>;
  if (!src) {
    return (
      <button type="button" onClick={() => void load()} className="text-sm text-lime">
        Play recording
      </button>
    );
  }
  return <RecordingPlayer src={src} />;
}

function clock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}
