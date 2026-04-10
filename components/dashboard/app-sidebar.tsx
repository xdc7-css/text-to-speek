import Link from "next/link";
import { LayoutDashboard, Mic2, Sparkles, History, Settings } from "lucide-react";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/voices", label: "Voices", icon: Mic2 },
  { href: "/generate", label: "Generate", icon: Sparkles },
  { href: "/history", label: "History", icon: History },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function AppSidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-white/10 bg-black/20 p-6 md:block">
      <div className="mb-8 text-lg font-semibold">VoiceForge</div>
      <nav className="space-y-2">{links.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} className="glass flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted hover:text-white">
          <Icon className="h-4 w-4" />{label}
        </Link>
      ))}</nav>
    </aside>
  );
}
