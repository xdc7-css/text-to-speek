import { SpeechGeneration } from "@/types";

export function HistoryTable({ rows }: { rows: SpeechGeneration[] }) {
  return (
    <div className="glass overflow-hidden rounded-3xl">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-white/10 text-muted"><tr><th className="p-3">Text</th><th>Duration</th><th>Date</th><th>Actions</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.id} className="border-b border-white/5"><td className="p-3">{r.inputText}</td><td>{r.durationSeconds}s</td><td>{r.createdAt}</td><td><button className="mr-2">Play</button><a href={r.outputAudioUrl} download>Download</a></td></tr>)}</tbody>
      </table>
    </div>
  );
}
