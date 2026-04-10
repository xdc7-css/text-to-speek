export function PricingCard({ tier, price, description, features, featured = false }: { tier: string; price: string; description: string; features: string[]; featured?: boolean }) {
  return (
    <article className={`rounded-3xl border p-6 ${featured ? "border-primary bg-primary/10" : "border-white/10 bg-white/5"}`}>
      <h3 className="text-xl font-semibold">{tier}</h3>
      <p className="mt-2 text-3xl font-bold">{price}<span className="text-sm text-muted">/mo</span></p>
      <p className="mt-3 text-sm text-muted">{description}</p>
      <ul className="mt-4 space-y-2 text-sm text-muted">{features.map((f) => <li key={f}>• {f}</li>)}</ul>
    </article>
  );
}
