import { splitTranscript } from "@/lib/speaking";

export function TranscriptText({ text }: { text: string }) {
  const parts = splitTranscript(text);
  if (parts.length === 0) {
    return <p className="text-muted">Nothing was transcribed.</p>;
  }
  return (
    <p className="text-lg leading-8">
      {parts.map((part, index) =>
        part.filler ? (
          <mark key={index} className="rounded bg-ember/20 px-0.5 text-ember" title="Filler">
            {part.text}
          </mark>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </p>
  );
}
