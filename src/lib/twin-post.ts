const META_PATTERNS = [
  /never get past the subject line/i,
  /here is a version you can publish/i,
  /a topic line is not a post/i,
  /people keep announcing the topic/i,
  /the useful way to talk about/i,
  /say who it is for/i,
  /specific beats a paraphrase/i,
  /leave the rest in your notes/i,
  /writing advice/i,
  /as an ai\b/i,
  /here(?:'|’)s (?:a |your )?(?:rewritten |twin )?post/i,
];

const SLANG: Array<[RegExp, string]> = [
  [/\blmk\b/gi, "let me know"],
  [/\bvid\b/gi, "video"],
  [/\bu\b/gi, "you"],
  [/\bur\b/gi, "your"],
  [/\bpls\b/gi, "please"],
  [/\bthx\b/gi, "thanks"],
];

function cleanInput(input: string): string {
  return input.replace(/\s+/g, " ").trim().replace(/^["']|["']$/g, "");
}

function expandSlang(input: string): string {
  return SLANG.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), input);
}

function sentenceCase(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return trimmed;
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function looksLikeQuestion(input: string): boolean {
  return /\?$/.test(input.trim()) || /^(who|what|when|where|why|how|should|can|do|does|is|are)\b/i.test(input);
}

function looksLikeRoughPost(input: string): boolean {
  const words = input.split(/\s+/).filter(Boolean);
  return words.length >= 4 || /[.!?]$/.test(input);
}

/** True when the model (or old fallback) returned advice instead of a post. */
export function looksLikeMetaTwinOutput(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return true;
  return META_PATTERNS.some((pattern) => pattern.test(trimmed));
}

export function sanitizeTwinOutput(text: string): string {
  return text
    .trim()
    .replace(/^["'`]+|["'`]+$/g, "")
    .replace(/^(?:post|tweet|caption|output)\s*:\s*/i, "")
    .trim();
}

/**
 * Used when Claude is unavailable. Always returns a standalone social post,
 * never writing advice and never a quoted copy of the input.
 */
export function writeFallbackTwinPost(
  input: string,
  tone?: "professional" | "neutral" | "casual" | string
): string {
  const cleaned = cleanInput(input).slice(0, 180) || "this launch";
  const spoken = sentenceCase(expandSlang(cleaned)).replace(/[.]+$/, "");
  const professional = tone === "professional";

  if (looksLikeQuestion(cleaned)) {
    const question = spoken.endsWith("?") ? spoken : `${spoken}?`;
    if (professional) {
      return `${question}\n\nI want a direct answer from people who have already done this.`;
    }
    return `${question}\n\nNeed honest takes, not polite ones.`;
  }

  if (!looksLikeRoughPost(cleaned)) {
    if (professional) {
      return `${sentenceCase(cleaned)} is the focus this week. Starting with the smallest useful step and shipping that first.`;
    }
    return `${sentenceCase(cleaned)} is happening. If you're in it too, you already know.`;
  }

  const rewritten = rewriteRoughPost(cleaned, professional);
  return rewritten;
}

function rewriteRoughPost(input: string, professional: boolean): string {
  const spoken = sentenceCase(expandSlang(input)).replace(/[.!?]+$/, "");
  if (professional) {
    return `${spoken}. Sharing this while it is still fresh.`;
  }
  if (input === input.toUpperCase() && /[A-Z]/.test(input)) {
    return `${spoken}. Don't sleep on this one.`;
  }
  return `${spoken}. Tell me what you actually think.`;
}

export function twinSystemPrompt(): string {
  return `You write ready-to-publish social posts for a creator's AI twin.

The user message is either a short topic / rough idea, or one or more posts they already wrote.

If it is a topic, a title, or a note under about 40 words, write a complete post about it. Do not echo the topic back as the whole post. Open with a specific hook, make one clear point in the creator's words, and end with a line people can reply to.

If it is already a full post, rewrite it in that same voice: sharper hook, same facts, no invented claims, similar length.

Rules:
- Output only the post. No labels, no surrounding quotation marks, no "AI Twin version", no preamble.
- A topic must become 40 to 120 words. A full source post stays close to its original length.
- Sound like a person. Do not add "drop a follow", "10x", or generic hype.
- Do not mention that you are an AI or that a voice is being cloned.
- Never give writing advice. Never explain how to write a post. Never say "here is a version you can publish."`;
}

export function demoTwinSystemPrompt(): string {
  return `You rewrite a visitor's rough note into ONE social post they could publish right now.

Return only the post. No title, no labels, no quotation marks, no preamble, no closing explanation.

Rules:
- Keep the same meaning as the input.
- Open with a punchier hook.
- Preserve casual tone, slang, and energy when the input is casual.
- Keep business input professional without becoming stiff.
- If the input is hype, keep the hype without adding fake claims.
- If the input is a question, publish it as a post that still asks the question.
- If the input is one word, write a short post about that word in a creator voice.
- Optional: 1-2 hashtags or emoji only when they feel natural.
- Do not give writing advice.
- Do not talk about hooks, posts, publishing, or subject lines.
- Do not quote or wrap the original input.
- Do not invent facts, links, or results that were not in the input.
- Stay under 80 words.`;
}
