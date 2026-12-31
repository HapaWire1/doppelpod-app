import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  demoTwinSystemPrompt,
  looksLikeMetaTwinOutput,
  sanitizeTwinOutput,
  writeFallbackTwinPost,
} from "@/lib/twin-post";
import {
  DEMO_GLOBAL_PER_DAY,
  DEMO_IP_PER_DAY,
  DEMO_IP_PER_HOUR,
  DEMO_IP_PER_MINUTE,
  DEMO_MAX_TOKENS,
  clipDemoOutput,
  sanitizeDemoInput,
} from "@/lib/demo-limits";

function clientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = sanitizeDemoInput(body?.posts);
    if (!parsed.ok) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const ip = clientIp(req);
    const minute = checkRateLimit(`demo:ip:min:${ip}`, DEMO_IP_PER_MINUTE, 60 * 1000);
    if (!minute.allowed) {
      return NextResponse.json(
        { error: "Demo limit reached. Start a free trial to keep writing." },
        { status: 429 }
      );
    }
    const hour = checkRateLimit(`demo:ip:hour:${ip}`, DEMO_IP_PER_HOUR, 60 * 60 * 1000);
    if (!hour.allowed) {
      return NextResponse.json(
        { error: "Demo limit reached. Start a free trial to keep writing." },
        { status: 429 }
      );
    }
    const day = checkRateLimit(`demo:ip:day:${ip}`, DEMO_IP_PER_DAY, 24 * 60 * 60 * 1000);
    if (!day.allowed) {
      return NextResponse.json(
        { error: "Demo limit reached. Start a free trial to keep writing." },
        { status: 429 }
      );
    }
    const globalDay = checkRateLimit("demo:global:day", DEMO_GLOBAL_PER_DAY, 24 * 60 * 60 * 1000);
    if (!globalDay.allowed) {
      return NextResponse.json(
        { error: "Demo limit reached. Start a free trial to keep writing." },
        { status: 429 }
      );
    }

    let text = "";
    let fallback = false;
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      text = writeFallbackTwinPost(parsed.text, "casual");
      fallback = true;
    } else {
      const client = new Anthropic({ apiKey });
      const message = await client.messages.create({
        model: "claude-sonnet-5",
        max_tokens: DEMO_MAX_TOKENS,
        system: demoTwinSystemPrompt(),
        messages: [
          {
            role: "user",
            content: `Rewrite this into one ready-to-publish social post. Output only the post.\n\n${parsed.text}`,
          },
        ],
      });
      text = sanitizeTwinOutput(message.content[0].type === "text" ? message.content[0].text : "");
      if (!text || looksLikeMetaTwinOutput(text)) {
        const retry = await client.messages.create({
          model: "claude-sonnet-5",
          max_tokens: DEMO_MAX_TOKENS,
          system: demoTwinSystemPrompt(),
          messages: [
            {
              role: "user",
              content: `Write only the social post. No advice. No labels.\n\n${parsed.text}`,
            },
          ],
        });
        text = sanitizeTwinOutput(retry.content[0].type === "text" ? retry.content[0].text : "");
      }
      if (!text || looksLikeMetaTwinOutput(text)) {
        console.warn("[demo-generate-twin] Model output looked like advice; using fallback");
        text = writeFallbackTwinPost(parsed.text, "casual");
        fallback = true;
      }
    }

    return NextResponse.json({
      text: clipDemoOutput(text),
      fallback,
      demo: true,
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error("[demo-generate-twin] Error:", errorMessage);
    return NextResponse.json(
      { error: "The demo could not write a post. Try again in a moment." },
      { status: 500 }
    );
  }
}
