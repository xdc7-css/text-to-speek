import { SectionHeader } from "@/components/shared/section-header";

export default function SettingsPage() {
  return (
    <main>
      <SectionHeader title="Settings" subtitle="Profile, subscription, storage, and provider connections." />
      <div className="grid gap-4 md:grid-cols-2">
        <section className="glass rounded-3xl p-6"><h2 className="text-lg font-semibold">Profile</h2><p className="mt-2 text-sm text-muted">Manage name, email, and avatar.</p></section>
        <section className="glass rounded-3xl p-6"><h2 className="text-lg font-semibold">Plan</h2><p className="mt-2 text-sm text-muted">Pro plan • Active • Renews May 10, 2026</p></section>
        <section className="glass rounded-3xl p-6"><h2 className="text-lg font-semibold">API Provider Status</h2><p className="mt-2 text-sm text-muted">Voice clone provider: Connected (mock)</p></section>
        <section className="glass rounded-3xl p-6"><h2 className="text-lg font-semibold">Storage Usage</h2><p className="mt-2 text-sm text-muted">1.8GB of 50GB used</p></section>
      </div>
    </main>
  );
}
