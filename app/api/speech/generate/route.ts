import { NextResponse } from "next/server";
import { generateSpeechSchema } from "@/lib/validations/voice";
import { voiceProvider } from "@/lib/providers/voice-provider";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = generateSpeechSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const generated = await voiceProvider.generateSpeech({ text: parsed.data.text, voiceId: parsed.data.voiceRefId, options: parsed.data.options });
  // TODO: Upload generated.audioBuffer to Supabase storage and store `speech_generations` row.
  return NextResponse.json({ outputAudioUrl: "/demo/output-1.mp3", durationSeconds: generated.durationSeconds });
}
