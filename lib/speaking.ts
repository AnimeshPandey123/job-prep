export type SpeakingStats = {
  words: number;
  wpm: number;
  fillers: number;
  pauses: number;
};

export type TranscriptPart = {
  text: string;
  filler: boolean;
};

const FILLER =
  /\b(?:um+|uh+|er+|erm+|hmm+|ah+|you know|sort of|kind of|i mean)\b/gi;

export function splitTranscript(text: string): TranscriptPart[] {
  const parts: TranscriptPart[] = [];
  let last = 0;
  for (const match of text.matchAll(FILLER)) {
    const index = match.index ?? 0;
    if (index > last) parts.push({ text: text.slice(last, index), filler: false });
    parts.push({ text: match[0], filler: true });
    last = index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last), filler: false });
  return parts;
}

export function countFillers(text: string): number {
  return splitTranscript(text).filter((part) => part.filler).length;
}

export function analyseSpeech(transcript: string, durationSec: number, pauses: number): SpeakingStats {
  const words = transcript.trim().split(/\s+/).filter(Boolean).length;
  const minutes = durationSec / 60;
  const wpm = minutes > 0 && words > 0 ? Math.round(words / minutes) : 0;
  return {
    words,
    wpm,
    fillers: countFillers(transcript),
    pauses,
  };
}

export function paceNote(stats: SpeakingStats): string {
  if (stats.words < 25) {
    return "Too few words to judge pace. Say the whole answer, then listen back.";
  }
  if (stats.wpm < 120) {
    return `${stats.wpm} words a minute is slow for an interview. It sounds like you are searching. Aim nearer 140, and pause on purpose after a point, not in the middle of one.`;
  }
  if (stats.wpm > 185) {
    return `${stats.wpm} words a minute is a rush. The decision gets lost. Finish the sentence, then leave a beat.`;
  }
  return `${stats.wpm} words a minute is a pace a hiring manager can follow.`;
}

export function fillerNote(stats: SpeakingStats): string {
  if (stats.words === 0) return "Fillers get marked once the words come through.";
  if (stats.fillers === 0) return "No ums or you-knows in the transcript.";
  const noun = stats.fillers === 1 ? "filler" : "fillers";
  return `${stats.fillers} ${noun}. Hear them on the playback, then say the same answer without them.`;
}

export function pauseNote(pauses: number): string {
  if (pauses === 0) return "No long silence once you had started.";
  const noun = pauses === 1 ? "pause" : "pauses";
  return `${pauses} long ${noun}. A pause before a decision is fine. A pause inside a sentence sounds lost.`;
}
