import { Voice } from "@/types";

export function VoiceCard({ voice }: { voice: Voice }) {
  return (
    <article className="glass rounded-2xl p-4">
      <h3 className="font-semibold">{voice.name}</h3>
      <p className="mt-1 text-xs text-muted">{voice.language} • {voice.createdAt}</p>
      <div className="mt-4 flex gap-2 text-sm">
        <button className="rounded-lg bg-primary px-3 py-1 text-black">Use</button>
        <button className="rounded-lg border border-white/10 px-3 py-1">Rename</button>
        <button className="rounded-lg border border-red-400/40 px-3 py-1 text-red-300">Delete</button>
      </div>
    </article>
  );
}
