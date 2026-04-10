import { LucideIcon } from "lucide-react";

export function FeatureCard({ title, description, icon: Icon }: { title: string; description: string; icon: LucideIcon }) {
  return (
    <article className="glass rounded-3xl p-6 transition hover:-translate-y-0.5 hover:border-white/20">
      <Icon className="mb-4 h-5 w-5 text-accent" />
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted">{description}</p>
    </article>
  );
}
