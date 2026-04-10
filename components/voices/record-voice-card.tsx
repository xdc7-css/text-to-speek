"use client";

import { useState } from "react";

export function RecordVoiceCard() {
  const [isRecording, setIsRecording] = useState(false);
  return (
    <div className="glass rounded-3xl p-6">
      <h3 className="text-lg font-semibold">Record in browser</h3>
      <p className="mt-2 text-sm text-muted">Capture directly from your microphone for fast setup.</p>
      <div className="mt-4 flex gap-2">
        <button className="rounded-xl bg-accent/90 px-4 py-2 text-black" onClick={() => setIsRecording((v) => !v)}>{isRecording ? "Stop" : "Start"} recording</button>
        <button className="rounded-xl border border-white/10 px-4 py-2">Preview</button>
      </div>
    </div>
  );
}
