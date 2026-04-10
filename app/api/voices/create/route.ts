import { NextResponse } from "next/server";
import { createVoiceSchema } from "@/lib/validations/voice";
import { voiceProvider } from "@/lib/providers/voice-provider";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createVoiceSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const providerResult = await voiceProvider.createVoice({ fileUrl: parsed.data.sampleAudioUrl, name: parsed.data.name, language: parsed.data.language });
  // TODO: insert into Supabase `voices` table with authenticated user.
  return NextResponse.json({ voiceId: providerResult.externalVoiceId, provider: providerResult.provider });
}
