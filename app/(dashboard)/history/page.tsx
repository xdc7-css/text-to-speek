import { HistoryTable } from "@/components/dashboard/history-table";
import { SectionHeader } from "@/components/shared/section-header";
import { demoGenerations } from "@/server/demo-data";

export default function HistoryPage() {
  return (
    <main>
      <SectionHeader title="History" subtitle="Search and manage generated speeches." />
      <div className="mb-4 grid gap-3 md:grid-cols-2">
        <input className="rounded-xl border border-white/10 bg-black/30 p-3" placeholder="Search by text..." />
        <select className="rounded-xl border border-white/10 bg-black/30 p-3"><option>All voices</option></select>
      </div>
      <HistoryTable rows={demoGenerations} />
    </main>
  );
}
