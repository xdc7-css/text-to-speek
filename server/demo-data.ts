import { SpeechGeneration, Voice } from "@/types";

export const demoVoices: Voice[] = [
  { id: "1", userId: "demo", provider: "mock", voiceId: "vf_founder", name: "Founder Narration", sampleAudioUrl: "/demo/founder.mp3", language: "en-US", createdAt: "2026-03-15" },
  { id: "2", userId: "demo", provider: "mock", voiceId: "vf_support", name: "Support Agent", sampleAudioUrl: "/demo/support.mp3", language: "en-GB", createdAt: "2026-03-20" }
];

export const demoGenerations: SpeechGeneration[] = [
  { id: "g1", userId: "demo", voiceRefId: "1", inputText: "Welcome to VoiceForge onboarding.", outputAudioUrl: "/demo/output-1.mp3", durationSeconds: 8, createdAt: "2026-04-01" },
  { id: "g2", userId: "demo", voiceRefId: "2", inputText: "Your order was shipped and arrives tomorrow.", outputAudioUrl: "/demo/output-2.mp3", durationSeconds: 7, createdAt: "2026-04-06" }
];
