export type Voice = {
  id: string;
  userId: string;
  provider: "mock" | "elevenlabs" | "coqui";
  voiceId: string;
  name: string;
  sampleAudioUrl: string;
  language: string;
  createdAt: string;
};

export type SpeechGeneration = {
  id: string;
  userId: string;
  voiceRefId: string;
  inputText: string;
  outputAudioUrl: string;
  durationSeconds: number;
  createdAt: string;
};

export type GenerateOptions = {
  speakingStyle: "natural" | "expressive" | "narration";
  stability: number;
  clarity: number;
  speed: number;
};
