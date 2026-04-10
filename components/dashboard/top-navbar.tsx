export function TopNavbar() {
  return (
    <header className="mb-8 mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
      <input placeholder="Search voices or generations..." className="w-full max-w-sm bg-transparent text-sm outline-none placeholder:text-muted" />
      <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400" />
    </header>
  );
}
