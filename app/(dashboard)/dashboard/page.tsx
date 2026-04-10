import { MetricCard } from "@/components/dashboard/metric-card";
import { SectionHeader } from "@/components/shared/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { demoGenerations } from "@/server/demo-data";

export default function DashboardPage() {
  return (
    <main>
      <SectionHeader title="Dashboard" subtitle="Monitor voice assets, usage, and speech output." />
      <section className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Total voices" value="4" />
        <MetricCard label="Total generations" value="182" />
        <MetricCard label="Storage used" value="1.8 GB" />
        <MetricCard label="Current plan" value="Pro" />
      </section>
      <section className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6">
          <h2 className="mb-4 text-lg font-semibold">Recent generations</h2>
          <div className="space-y-3">{demoGenerations.slice(0, 4).map((g) => <div key={g.id} className="rounded-xl border border-white/10 p-3 text-sm">{g.inputText}</div>)}</div>
        </div>
        <EmptyState title="Quick actions" description="Create your next voice profile from the Voices page or jump to Generate to synthesize audio instantly." />
      </section>
    </main>
  );
}
