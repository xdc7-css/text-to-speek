"use client";

import { useState } from "react";

export function AudioPlayerCard({ audioUrl }: { audioUrl: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="glass mt-6 rounded-3xl p-6">
      <h3 className="text-lg font-semibold">Generated audio</h3>
      <p className="mt-2 text-sm text-muted">Waveform preview • 00:00 / 00:08</p>
      <div className="mt-4 flex gap-2">
        <button className="rounded-xl bg-primary px-4 py-2 text-black" onClick={() => setPlaying((v) => !v)}>{playing ? "Pause" : "Play"}</button>
        <a href={audioUrl} download className="rounded-xl border border-white/10 px-4 py-2">Download</a>
      </div>
    </div>
  );
}
