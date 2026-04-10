"use client";

import { useState } from "react";

export function UploadDropzone() {
  const [progress, setProgress] = useState(0);
  return (
    <div className="glass rounded-3xl p-6">
      <h3 className="text-lg font-semibold">Upload sample</h3>
      <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 p-10 text-center">
        <input type="file" accept="audio/*" className="hidden" onChange={() => setProgress(100)} />
        <span className="text-sm">Drop audio or click to upload</span>
        <span className="mt-2 text-xs text-muted">WAV / MP3 / M4A • 30-120s clean sample recommended</span>
      </label>
      <div className="mt-4 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} /></div>
    </div>
  );
}
