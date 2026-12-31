/** Public marketing demo limits. Keep these tight: no account, no user data. */
export const DEMO_MAX_INPUT_CHARS = 280;
export const DEMO_MAX_OUTPUT_CHARS = 480;
export const DEMO_MAX_TOKENS = 160;

export const DEMO_IP_PER_MINUTE = 3;
export const DEMO_IP_PER_HOUR = 8;
export const DEMO_IP_PER_DAY = 12;
export const DEMO_GLOBAL_PER_DAY = 200;

export function sanitizeDemoInput(raw: unknown): { ok: true; text: string } | { ok: false; error: string } {
  if (typeof raw !== "string") {
    return { ok: false, error: "Type a short post to try the twin." };
  }
  const text = raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
  if (!text) {
    return { ok: false, error: "Type a short post to try the twin." };
  }
  if (text.length > DEMO_MAX_INPUT_CHARS) {
    return { ok: false, error: `Keep the demo under ${DEMO_MAX_INPUT_CHARS} characters.` };
  }
  return { ok: true, text };
}

export function clipDemoOutput(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length <= DEMO_MAX_OUTPUT_CHARS) return trimmed;
  return `${trimmed.slice(0, DEMO_MAX_OUTPUT_CHARS - 1).trim()}…`;
}
