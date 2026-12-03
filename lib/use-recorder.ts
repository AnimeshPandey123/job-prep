"use client";

import { startTranscriber } from "./recognition";
import { analyseSpeech, type SpeakingStats } from "./speaking";

export type Take = {
  blob: Blob;
  url: string;
  transcript: string;
  stats: SpeakingStats;
};

type RecorderHandle = {
  stop: () => Promise<Take>;
};

const SPEECH_RMS = 0.03;
const PAUSE_MS = 1400;

export async function openRecorder(
  onLevel: (level: number) => void,
  onHeard: (transcript: string, interim: string) => void,
  onNotice: (message: string) => void,
): Promise<RecorderHandle> {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error("This browser cannot use a microphone.");
  }

  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 },
  });

  const mimeType = pickMime();
  const recorder = mimeType
    ? new MediaRecorder(stream, { mimeType })
    : new MediaRecorder(stream);
  const chunks: Blob[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };

  const audio = new AudioContext();
  if (audio.state === "suspended") void audio.resume();
  const source = audio.createMediaStreamSource(stream);
  const analyser = audio.createAnalyser();
  analyser.fftSize = 1024;
  source.connect(analyser);
  const samples = new Uint8Array(analyser.fftSize);

  let pauses = 0;
  let heardSpeech = false;
  let silenceStarted: number | null = null;
  let lastPaint = 0;
  let frame = 0;
  let running = true;

  const watch = (now: number) => {
    if (!running) return;
    analyser.getByteTimeDomainData(samples);
    let sum = 0;
    for (let index = 0; index < samples.length; index += 1) {
      const sample = (samples[index] - 128) / 128;
      sum += sample * sample;
    }
    const rms = Math.sqrt(sum / samples.length);
    if (rms >= SPEECH_RMS) {
      if (silenceStarted !== null && heardSpeech && now - silenceStarted >= PAUSE_MS) pauses += 1;
      silenceStarted = null;
      heardSpeech = true;
    } else if (heardSpeech && silenceStarted === null) {
      silenceStarted = now;
    }
    if (now - lastPaint > 80) {
      lastPaint = now;
      onLevel(Math.min(1, rms * 5));
    }
    frame = window.requestAnimationFrame(watch);
  };
  frame = window.requestAnimationFrame(watch);

  let latestTranscript = "";
  const transcriber = startTranscriber((heard) => {
    latestTranscript = heard.transcript;
    onHeard(heard.transcript, heard.interim);
  }, onNotice);

  recorder.start(250);

  return {
    stop: () =>
      new Promise((resolve, reject) => {
        running = false;
        window.cancelAnimationFrame(frame);
        onLevel(0);
        if (
          silenceStarted !== null &&
          heardSpeech &&
          performance.now() - silenceStarted >= PAUSE_MS
        ) {
          pauses += 1;
        }
        transcriber.stop();
        window.setTimeout(() => {
          const transcript = latestTranscript.replace(/\s+/g, " ").trim();
          const finish = () => {
            stream.getTracks().forEach((track) => track.stop());
            void audio.close();
            const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
            if (blob.size === 0) {
              reject(new Error("The microphone produced no audio."));
              return;
            }
            resolve({
              blob,
              url: URL.createObjectURL(blob),
              transcript,
              stats: analyseSpeech(transcript, 1, pauses),
            });
          };
          recorder.onstop = finish;
          if (recorder.state === "inactive") finish();
          else recorder.stop();
        }, 350);
      }),
  };
}

function pickMime(): string {
  const types = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
  return types.find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}

export function micMessage(error: unknown): string {
  if (error instanceof DOMException) {
    if (error.name === "NotAllowedError" || error.name === "PermissionDeniedError") {
      return "Allow the microphone for this site, then start again.";
    }
    if (error.name === "NotFoundError") return "No microphone was found.";
  }
  if (error instanceof Error && error.message) return error.message;
  return "The microphone did not start.";
}

export function withDuration(take: Take, durationSec: number): Take {
  return {
    ...take,
    stats: analyseSpeech(take.transcript, durationSec, take.stats.pauses),
  };
}
