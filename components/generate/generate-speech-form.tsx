"use client";

import { useState } from "react";
import { demoVoices } from "@/server/demo-data";
import { AudioPlayerCard } from "./audio-player-card";

export function GenerateSpeechForm() {
  const [text, setText] = useState("Welcome to VoiceForge. Your voice, generated on demand.");
  const [resultUrl, setResultUrl] = useState<string | null>(null);

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="glass rounded-3xl p-6 lg:col-span-2">
        <textarea value={text} onChange={(e) => setText(e.target.value)} className="min-h-52 w-full rounded-2xl border border-white/10 bg-black/20 p-4" />
        <p className="mt-2 text-right text-xs text-muted">{text.length}/2500</p>
      </div>
      <aside className="glass space-y-3 rounded-3xl p-6">
        <select className="w-full rounded-xl border border-white/10 bg-black/40 p-3">{demoVoices.map((v) => <option key={v.id}>{v.name}</option>)}</select>
        <input type="range" min={0} max={1} step={0.1} defaultValue={0.7} />
        <input type="range" min={0} max={1} step={0.1} defaultValue={0.8} />
        <input type="range" min={0.5} max={1.5} step={0.05} defaultValue={1} />
        <button disabled={!text.trim()} onClick={() => setResultUrl("/demo/output-1.mp3")} className="w-full rounded-xl bg-primary py-3 font-medium text-black disabled:opacity-40">Generate speech</button>
        <button onClick={() => setText("")} className="w-full rounded-xl border border-white/10 py-3">Clear</button>
      </aside>
      {resultUrl && <div className="lg:col-span-3"><AudioPlayerCard audioUrl={resultUrl} /></div>}
    </div>
  );
}
