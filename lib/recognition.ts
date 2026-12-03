export type Heard = {
  transcript: string;
  interim: string;
};

type RecognitionResult = {
  readonly isFinal: boolean;
  readonly 0: { readonly transcript: string };
};

type RecognitionEvent = Event & {
  readonly resultIndex: number;
  readonly results: ArrayLike<RecognitionResult>;
};

type RecognitionError = Event & { readonly error?: string };

type Recognition = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: RecognitionError) => void) | null;
  onend: (() => void) | null;
};

type RecognitionWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

export function canTranscribe(): boolean {
  if (typeof window === "undefined") return false;
  const host = window as RecognitionWindow;
  return Boolean(host.SpeechRecognition ?? host.webkitSpeechRecognition);
}

export function startTranscriber(onHeard: (heard: Heard) => void, onError: (message: string) => void): {
  stop: () => void;
} {
  const host = window as RecognitionWindow;
  const Ctor = host.SpeechRecognition ?? host.webkitSpeechRecognition;
  if (!Ctor) {
    onError("This browser can record you, but it cannot transcribe. Use Chrome or Edge for the words.");
    return { stop: () => {} };
  }

  const recognition = new Ctor();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "en-GB";

  let committed = "";
  let sessionFinal = "";
  let keepGoing = true;

  const publish = (interim: string) => {
    const transcript = `${committed} ${sessionFinal}`.replace(/\s+/g, " ").trim();
    onHeard({ transcript, interim: interim.trim() });
  };

  recognition.onresult = (event) => {
    let interim = "";
    sessionFinal = "";
    for (let index = 0; index < event.results.length; index += 1) {
      const result = event.results[index];
      const text = result[0]?.transcript ?? "";
      if (result.isFinal) sessionFinal += text;
      else interim += text;
    }
    publish(interim);
  };

  recognition.onerror = (event) => {
    if (event.error === "no-speech" || event.error === "aborted") return;
    if (event.error === "not-allowed") {
      keepGoing = false;
      onError("The microphone is blocked. Allow it for this site, then start again.");
      return;
    }
    if (event.error === "network") {
      onError("Transcription needs a network connection. The recording will still be here to play back.");
    }
  };

  recognition.onend = () => {
    const chunk = `${sessionFinal}`.trim();
    if (chunk) committed = `${committed} ${chunk}`.replace(/\s+/g, " ").trim();
    sessionFinal = "";
    publish("");
    if (!keepGoing) return;
    window.setTimeout(() => {
      if (!keepGoing) return;
      try {
        recognition.start();
      } catch {
        // The engine can still be shutting down. The next onend retries.
      }
    }, 200);
  };

  try {
    recognition.start();
  } catch {
    onError("Transcription did not start. The recording will still be here to play back.");
  }

  return {
    stop: () => {
      keepGoing = false;
      try {
        recognition.stop();
      } catch {
        recognition.abort();
      }
    },
  };
}
