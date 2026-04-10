import { GenerateOptions } from "@/types";

export type CreateVoiceInput = { fileUrl: string; name: string; language: string };
export type CreateVoiceResult = { provider: "mock" | "elevenlabs" | "coqui"; externalVoiceId: string };

export interface VoiceProvider {
  createVoice(input: CreateVoiceInput): Promise<CreateVoiceResult>;
  generateSpeech(input: { text: string; voiceId: string; options: GenerateOptions }): Promise<{ audioBuffer: Buffer; durationSeconds: number }>;
}

class MockVoiceProvider implements VoiceProvider {
  async createVoice(input: CreateVoiceInput): Promise<CreateVoiceResult> {
    return { provider: "mock", externalVoiceId: `vf_${input.name.toLowerCase().replace(/\s+/g, "_")}` };
  }

  async generateSpeech(input: { text: string; voiceId: string; options: GenerateOptions }) {
    const fake = Buffer.from(`FAKE_MP3_DATA:${input.voiceId}:${input.text}`);
    return { audioBuffer: fake, durationSeconds: Math.max(3, Math.round(input.text.length / 18)) };
  }
}

export const voiceProvider: VoiceProvider = new MockVoiceProvider();
