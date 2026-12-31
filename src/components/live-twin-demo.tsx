"use client";

import { useState } from "react";
import { DEMO_MAX_INPUT_CHARS } from "@/lib/demo-limits";
import type { TwinOrbState } from "@/components/twin-orb";

export function LiveTwinDemo({
  onActivity,
}: {
  onActivity?: (state: TwinOrbState, length: number) => void;
}) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateInput(value: string) {
    const next = value.slice(0, DEMO_MAX_INPUT_CHARS);
    setInput(next);
    onActivity?.(next.trim() ? "listening" : "idle", next.length);
  }

  async function runDemo() {
    const posts = input.trim();
    if (!posts || loading) return;
    setLoading(true);
    setError("");
    setOutput("");
    onActivity?.("thinking", posts.length);

    try {
      const res = await fetch("/api/demo-generate-twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ posts }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Demo failed");
      }
      setOutput(data.text || "");
      onActivity?.("speaking", posts.length);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Demo failed";
      setError(msg);
      onActivity?.("idle", posts.length);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="live-demo marketing-card p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="marketing-label">Live twin demo</p>
        <p className="text-xs text-[var(--m-muted)]">No account needed</p>
      </div>
      <label htmlFor="twin-demo-input" className="mt-4 block text-sm font-medium">
        Type a rough post
      </label>
      <textarea
        id="twin-demo-input"
        className="live-demo-input mt-2"
        rows={3}
        maxLength={DEMO_MAX_INPUT_CHARS}
        placeholder="just posted a new vid lmk what u think"
        value={input}
        onChange={(e) => updateInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            void runDemo();
          }
        }}
      />
      <div className="mt-2 flex items-center justify-between gap-3 text-xs text-[var(--m-muted)]">
        <span>{input.length}/{DEMO_MAX_INPUT_CHARS}</span>
        <span>Text only. Voice and video stay in the trial.</span>
      </div>
      <button
        type="button"
        className="marketing-cta mt-4 w-full"
        onClick={() => void runDemo()}
        disabled={loading || !input.trim()}
      >
        {loading ? "Twin is writing…" : "See my twin's version"}
      </button>
      {error && (
        <p className="mt-3 text-sm text-[#ff8ab8]" role="alert">
          {error}
        </p>
      )}
      <div className="mt-4 min-h-[5.5rem] border-t border-[var(--m-line)] pt-4" aria-live="polite">
        <p className="text-sm font-medium text-[var(--m-twin)]">Your twin wrote</p>
        {output ? (
          <p className="mt-2 text-sm leading-relaxed sm:text-base">{output}</p>
        ) : (
          <p className="mt-2 text-sm text-[var(--m-muted)]">
            The rewrite shows up here. You still decide what goes live.
          </p>
        )}
      </div>
    </div>
  );
}
