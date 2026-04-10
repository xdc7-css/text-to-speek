export function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <article className="glass rounded-2xl p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </article>
  );
}
