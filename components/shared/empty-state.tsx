import { AudioWaveform } from "lucide-react";

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="glass flex flex-col items-center rounded-3xl p-10 text-center">
      <AudioWaveform className="mb-4 h-10 w-10 text-accent" />
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted">{description}</p>
    </div>
  );
}
