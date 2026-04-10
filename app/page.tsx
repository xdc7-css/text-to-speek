import Link from "next/link";
import { FeatureCard } from "@/components/shared/feature-card";
import { PricingCard } from "@/components/shared/pricing-card";
import { Sparkles, AudioWaveform, ShieldCheck, Globe, Mic2, History } from "lucide-react";

const features = [
  { title: "Voice Cloning", description: "Create your unique AI voice from a short sample.", icon: AudioWaveform },
  { title: "Fast Text-to-Speech", description: "Generate studio-grade speech in seconds.", icon: Sparkles },
  { title: "Audio History", description: "Track, replay, and download every generation.", icon: History },
  { title: "Secure Cloud Storage", description: "Enterprise-grade storage and privacy by default.", icon: ShieldCheck },
  { title: "Browser Recording", description: "Capture clean samples with built-in recording tools.", icon: Mic2 },
  { title: "Multi-language", description: "Support global audiences with multilingual speech.", icon: Globe }
];

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <div className="text-xl font-semibold tracking-tight">VoiceForge</div>
        <nav className="hidden gap-8 text-sm text-muted md:flex">
          <a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#demo">Demo</a>
        </nav>
        <div className="flex gap-3">
          <Link href="/sign-in" className="rounded-xl px-4 py-2 text-sm text-muted hover:text-white">Sign In</Link>
          <Link href="/sign-up" className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-black">Get Started</Link>
        </div>
      </header>
      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-10 md:grid-cols-2">
        <div className="space-y-6">
          <p className="inline-flex rounded-full border border-white/20 px-3 py-1 text-xs text-muted">Premium AI Voice SaaS</p>
          <h1 className="text-5xl font-semibold leading-tight">Turn text into your own voice.</h1>
          <p className="max-w-xl text-muted">Upload or record your voice, generate a secure AI model, and transform text into natural audio for content, support, and product experiences.</p>
          <div className="flex gap-3">
            <Link href="/sign-up" className="rounded-2xl bg-primary px-6 py-3 font-medium text-black">Start for free</Link>
            <Link href="/dashboard" className="glass rounded-2xl px-6 py-3">See live demo</Link>
          </div>
        </div>
        <div className="glass relative rounded-3xl p-6 shadow-glow" id="demo">
          <div className="mb-5 text-sm text-muted">VoiceForge Studio</div>
          <div className="space-y-3">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">Voice: Founder Narration</div>
            <div className="h-28 rounded-2xl border border-white/10 bg-gradient-to-r from-indigo-500/20 to-cyan-500/10 p-4">"Welcome to our product launch..."</div>
            <button className="w-full rounded-2xl bg-accent/90 py-3 font-medium text-black">Generate Speech</button>
          </div>
        </div>
      </section>
      <section id="features" className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-8 text-3xl font-semibold">Everything you need to ship voice AI</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{features.map((f) => <FeatureCard key={f.title} {...f} />)}</div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-8 text-3xl font-semibold">How it works</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {["Upload voice", "Create voice model", "Type text", "Generate speech"].map((s, i) => (
            <div key={s} className="glass rounded-2xl p-5">
              <p className="text-xs text-accent">Step {i + 1}</p>
              <p className="mt-2 font-medium">{s}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16" id="pricing">
        <h2 className="mb-8 text-3xl font-semibold">Simple pricing that scales</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <PricingCard tier="Free" price="$0" description="Perfect for trying custom voice workflows" features={["1 voice model", "30 generations/month", "Community support"]} />
          <PricingCard tier="Pro" price="$39" featured description="For creators and product teams shipping voice" features={["10 voice models", "2,000 generations/month", "Priority processing"]} />
          <PricingCard tier="Studio" price="$129" description="Advanced controls and team collaboration" features={["Unlimited voices", "15,000 generations/month", "Dedicated support"]} />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-8 text-3xl font-semibold">Trusted by teams shipping voice experiences</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            "VoiceForge helped us launch localized onboarding in 3 days.",
            "The custom voice quality is shockingly natural for support flows.",
            "Our content ops team reduced narration costs by 70%."
          ].map((quote, idx) => (
            <article key={idx} className="glass rounded-2xl p-5 text-sm text-muted">
              “{quote}”
            </article>
          ))}
        </div>
      </section>
      <footer className="mx-auto grid max-w-7xl gap-6 border-t border-white/10 px-6 py-10 text-sm text-muted md:grid-cols-3">
        <div>© {new Date().getFullYear()} VoiceForge</div>
        <div className="flex gap-4"><span>Product</span><span>Legal</span><span>Status</span></div>
        <div className="flex gap-4 md:justify-end"><span>X</span><span>GitHub</span><span>LinkedIn</span></div>
      </footer>
    </main>
  );
}
