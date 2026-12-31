"use client";

import { useState, useEffect, useRef } from "react";

const examples = [
  {
    input: "just dropped a new track, go check it out 🔥",
    output: "New music out now. This one's been sitting in the vault — finally ready. Stream it. 🔗 in bio.",
  },
  {
    input: "had a great meeting today, learned a lot about scaling a startup",
    output: "Had a meeting today that reframed how I think about scale. The best founders aren't the ones with all the answers — they're the ones who keep showing up to learn.",
  },
  {
    input: "new youtube video on building habits that actually stick",
    output: "Most habit advice is wrong. It's not about discipline — it's about design. New video breaks it down. Link in bio.",
  },
];

const TYPING_SPEED = 28;
const PAUSE_AFTER_INPUT = 800;
const PAUSE_AFTER_OUTPUT = 2800;

type Phase = "typing-input" | "pause-input" | "typing-output" | "pause-output";

function TypewriterCard({
  example,
  onDone,
}: {
  example: (typeof examples)[number];
  onDone: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("typing-input");
  const [charIndex, setCharIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const inputText = phase === "typing-input" || phase === "pause-input" || phase === "typing-output" || phase === "pause-output"
    ? example.input.slice(0, phase === "typing-input" ? charIndex : example.input.length)
    : "";
  const outputText = phase === "typing-output"
    ? example.output.slice(0, charIndex)
    : phase === "pause-output"
      ? example.output
      : "";

  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (phase === "typing-input") {
      if (charIndex < example.input.length) {
        timeoutRef.current = setTimeout(() => setCharIndex(i => i + 1), TYPING_SPEED);
      } else {
        timeoutRef.current = setTimeout(() => { setPhase("typing-output"); setCharIndex(0); }, PAUSE_AFTER_INPUT);
      }
    } else if (phase === "typing-output") {
      if (charIndex < example.output.length) {
        timeoutRef.current = setTimeout(() => setCharIndex(i => i + 1), TYPING_SPEED);
      } else {
        timeoutRef.current = setTimeout(() => setPhase("pause-output"), PAUSE_AFTER_OUTPUT);
      }
    } else if (phase === "pause-output") {
      timeoutRef.current = setTimeout(onDone, 500);
    }

    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [phase, charIndex, example, onDone]);

  return (
    <div className="overflow-hidden border border-[var(--m-line)] bg-white">
      <div className="border-b border-[var(--m-line)] p-4 sm:p-5">
        <p className="mb-2 text-sm font-medium text-[var(--m-muted)]">You wrote</p>
        <p className="min-h-[2.5rem] text-sm leading-relaxed text-[var(--m-ink)]">
          {inputText}
          {phase === "typing-input" && (
            <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-[var(--m-muted)] align-middle" />
          )}
        </p>
      </div>
      <div className="p-4 sm:p-5">
        <p className="mb-2 text-sm font-medium text-[var(--m-twin)]">Your AI twin wrote</p>
        {(phase === "typing-output" || phase === "pause-output") && (
          <p className="min-h-[4rem] text-sm leading-relaxed text-[var(--m-ink)]">
            {outputText}
            {phase === "typing-output" && (
              <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-[var(--m-twin)] align-middle" />
            )}
          </p>
        )}
        {(phase === "typing-input" || phase === "pause-input") && (
          <div className="flex min-h-[4rem] items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--m-twin)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--m-twin)]/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--m-twin)]/40" />
          </div>
        )}
      </div>
    </div>
  );
}

export function DemoTypewriter({ onSignup }: { onSignup: () => void }) {
  const [exampleIndex, setExampleIndex] = useState(0);

  return (
    <div className="space-y-6">
      <TypewriterCard
        key={exampleIndex}
        example={examples[exampleIndex]}
        onDone={() => setExampleIndex(i => (i + 1) % examples.length)}
      />
      <div className="flex justify-center gap-1.5">
        {examples.map((_, i) => (
          <span
            key={i}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === exampleIndex ? "w-4 bg-[var(--m-twin)]" : "w-1 bg-[var(--m-line)]"
            }`}
          />
        ))}
      </div>

      <div className="space-y-2 text-center">
        <p className="text-sm text-[var(--m-muted)]">Ready to try for yourself?</p>
        <button type="button" className="marketing-cta" onClick={onSignup}>
          Create Free Account
        </button>
      </div>
    </div>
  );
}
