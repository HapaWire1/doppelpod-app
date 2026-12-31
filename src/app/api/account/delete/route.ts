import { NextResponse } from "next/server";
import { createAdminSupabaseClient, createServerSupabaseClient } from "@/lib/supabase-server";

const VOICE_BUCKET = "voice-samples";

async function removeUserVoiceObjects(
  admin: ReturnType<typeof createAdminSupabaseClient>,
  userId: string,
  voiceId: string | null
) {
  const paths = new Set<string>();
  if (voiceId) paths.add(voiceId);

  const { data: listed, error: listError } = await admin.storage.from(VOICE_BUCKET).list(userId);
  if (listError) {
    console.warn("[account/delete] Could not list voice samples:", listError.message);
  } else {
    for (const file of listed ?? []) {
      if (file.name) paths.add(`${userId}/${file.name}`);
    }
  }

  if (paths.size === 0) return;
  const { error: removeError } = await admin.storage.from(VOICE_BUCKET).remove([...paths]);
  if (removeError) {
    console.warn("[account/delete] Voice storage delete failed:", removeError.message);
  }
}

export async function DELETE() {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: prof } = await supabase
      .from("profiles")
      .select("email_confirmed, voice_id")
      .eq("id", user.id)
      .single();
    if (!prof?.email_confirmed) {
      return NextResponse.json(
        { error: "Please confirm your email before deleting your account." },
        { status: 403 }
      );
    }

    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!serviceRoleKey) {
      console.error("[account/delete] SUPABASE_SERVICE_ROLE_KEY not set — cannot delete auth user");
      return NextResponse.json(
        { error: "Account deletion is not configured. Please contact support." },
        { status: 500 }
      );
    }
    const admin = createAdminSupabaseClient();

    await removeUserVoiceObjects(admin, user.id, prof.voice_id ?? null);

    await admin.from("video_jobs").delete().eq("user_id", user.id);
    await admin.from("generations").delete().eq("user_id", user.id);
    await admin.from("usage_tracking").delete().eq("user_id", user.id);
    await admin.from("profiles").delete().eq("id", user.id);

    await admin.auth.admin.deleteUser(user.id);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[account/delete] Error:", err);
    return NextResponse.json(
      { error: "Failed to delete account." },
      { status: 500 }
    );
  }
}
