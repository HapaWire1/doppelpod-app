"use client";

export type TwinOrbState = "idle" | "listening" | "thinking" | "speaking";

const CAPTIONS: Record<TwinOrbState, string> = {
  idle: "Twin standing by",
  listening: "Reading your draft",
  thinking: "Rewriting in your voice",
  speaking: "Twin draft ready",
};

export function TwinOrb({
  state,
  intensity,
}: {
  state: TwinOrbState;
  intensity: number;
}) {
  const glow = Math.min(1, 0.35 + intensity / 280);

  return (
    <div className="twin-orb-wrap" data-state={state} style={{ ["--orb-glow" as string]: String(glow) }}>
      <div className="twin-orb" aria-hidden="true">
        <span className="twin-orb-ring twin-orb-ring-a" />
        <span className="twin-orb-ring twin-orb-ring-b" />
        <span className="twin-orb-core" />
        <span className="twin-orb-scan" />
      </div>
      <p className="twin-orb-caption">{CAPTIONS[state]}</p>
    </div>
  );
}
