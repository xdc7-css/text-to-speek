import { z } from "zod";

export const createVoiceSchema = z.object({
  name: z.string().min(2).max(80),
  language: z.string().min(2),
  sampleAudioUrl: z.string().url()
});

export const generateSpeechSchema = z.object({
  text: z.string().min(1).max(2500),
  voiceRefId: z.string(),
  options: z.object({
    speakingStyle: z.enum(["natural", "expressive", "narration"]),
    stability: z.number().min(0).max(1),
    clarity: z.number().min(0).max(1),
    speed: z.number().min(0.5).max(1.5)
  })
});
