import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, GitCompareArrows, History, Search, Swords, ShieldCheck, Network, Radar, FileSearch, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo, DISCLAIMER } from "@/components/lexforge/shared";
import { FRAMEWORKS, JURISDICTIONS, AGENTS } from "@/lib/lexforge/data";
import { pageHead } from "@/lib/lexforge/seo";

export const Route = createFileRoute("/")({
  head: pageHead("Turning Regulatory Conflicts into Compliant Solutions", "LexForge analyses DPDP, GDPR, CCPA and HIPAA obligations, flags potential conflicts, verifies citations and drafts compliance architectures."),
  component: Landing,
});

const INNOVATIONS = [
  { icon: BadgeCheck, title: "Zero-Fabrication Citations", body: "Every claim carries act, section, statutory text, official source and a verification status. Anything unchecked is shown as UNVERIFIED — never invented." },
  { icon: GitCompareArrows, title: "Intelligent Conflict Resolution", body: "Compares obligations across jurisdictions, separating potential conflicts from verified incompatibilities, with exceptions and uncertainties spelled out." },
  { icon: History, title: "Dynamic Amendment Impact Analysis", body: "Detects changes, compares old and new provisions and pinpoints exactly which technical specifications need updating." },
];
const STEPS = [
  { icon: Search, t: "Select jurisdictions", d: "Choose India, EU and US frameworks." },
  { icon: FileSearch, t: "Describe your product", d: "Data types, regions, purposes and transfers." },
  { icon: Swords, t: "Review conflicts", d: "A structured matrix with severity and status." },
  { icon: Network, t: "Ship compliant architecture", d: "Specs linked back to the law they satisfy." },
];
const AGENT_ICONS = [FileSearch, Swords, BadgeCheck, Network, ShieldCheck, Radar];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden bg-hero text-primary-foreground">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--accent)_1px,transparent_1px),linear-gradient(90deg,var(--accent)_1px,transparent_1px)] [background-size:56px_56px]" />
        <header className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Logo light />
          <nav className="hidden items-center gap-8 text-sm text-primary-foreground/75 md:flex">
            <a href="#features" className="hover:text-accent">Features</a>
            <a href="#how" className="hover:text-accent">How it works</a>
            <a href="#jurisdictions" className="hover:text-accent">Jurisdictions</a>
            <a href="#agents" className="hover:text-accent">AI pipeline</a>
          </nav>
          <Button asChild size="sm" className="bg-gold text-accent-foreground hover:opacity-90"><Link to="/analyze">Start Analysis</Link></Button>
        </header>
        <div className="relative mx-auto max-w-7xl px-6 pb-28 pt-16 md:pt-24">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 text-xs uppercase tracking-[0.25em] text-accent">Cross-Jurisdictional Regulatory Conflict Resolver</p>
          <h1 className="font-serif text-6xl font-extrabold tracking-[0.08em] md:text-8xl">LEXFORGE</h1>
          <p className="mt-4 max-w-3xl font-serif text-2xl text-accent md:text-4xl">Turning Regulatory Conflicts into Compliant Solutions.</p>
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/75">An intelligent regulatory analysis platform that transforms complex international laws into verified, actionable compliance architectures.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-gold text-accent-foreground shadow-gold hover:opacity-90"><Link to="/analyze">Start Analysis <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><a href="#features">Explore Features</a></Button>
          </div>
          <div className="mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-primary-foreground/15 pt-8">
            {[["3", "Jurisdictions"], ["4", "Frameworks"], ["6", "AI agents"]].map(([n, l]) => (
              <div key={l}><p className="font-serif text-3xl font-bold text-accent">{n}</p><p className="text-sm text-primary-foreground/60">{l}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto -mt-14 max-w-7xl px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {INNOVATIONS.map(({ icon: Icon, title, body }, i) => (
            <div key={title} className="relative rounded-2xl border bg-card p-7 shadow-card transition-transform hover:-translate-y-1">
              <span className="absolute right-6 top-6 font-serif text-4xl font-bold text-muted">0{i + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-accent"><Icon className="h-6 w-6" /></span>
              <h3 className="mt-5 font-serif text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">How it works</p>
        <h2 className="mt-2 font-serif text-4xl font-bold">From statute to system design</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, t, d }, i) => (
            <div key={t} className="rounded-2xl border bg-card p-6">
              <div className="flex items-center gap-3"><span className="font-serif text-2xl font-bold text-accent">{i + 1}</span><Icon className="h-5 w-5 text-secondary" /></div>
              <h3 className="mt-4 font-semibold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="jurisdictions" className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Supported jurisdictions</p>
          <h2 className="mt-2 font-serif text-4xl font-bold">Three regions. Four frameworks.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {JURISDICTIONS.map((j) => (
              <div key={j.id} className="rounded-2xl border border-primary-foreground/10 bg-secondary p-6">
                <p className="text-3xl">{j.flag}</p>
                <h3 className="mt-3 font-serif text-2xl font-bold">{j.name}</h3>
                <ul className="mt-4 space-y-2 text-sm text-primary-foreground/75">
                  {FRAMEWORKS.filter((f) => f.jurisdiction === j.id).map((f) => <li key={f.id} className="flex gap-2"><BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{f.name}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="agents" className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Multi-agent AI pipeline</p>
        <h2 className="mt-2 font-serif text-4xl font-bold">Six specialised agents, one audit trail</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AGENTS.map((a, i) => { const Icon = AGENT_ICONS[i] ?? Bot; return (
            <div key={a.id} className="flex gap-4 rounded-2xl border bg-card p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent-foreground"><Icon className="h-5 w-5" /></span>
              <div className="min-w-0"><p className="text-xs text-muted-foreground">Agent {i + 1}</p><h3 className="font-semibold uppercase tracking-wide">{a.name}</h3><p className="text-sm text-muted-foreground">{a.role}</p></div>
            </div>); })}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-hero p-8 text-primary-foreground md:flex-row md:items-center">
          <div><h3 className="font-serif text-2xl font-bold">Try the Global HealthTech demo</h3><p className="mt-1 text-primary-foreground/70">A preloaded healthcare scenario across all three jurisdictions.</p></div>
          <Button asChild size="lg" className="bg-gold text-accent-foreground hover:opacity-90"><Link to="/analyze">Start Analysis <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
      </section>

      <footer className="border-t bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-[1fr_2fr]">
          <div><Logo /><p className="mt-3 text-sm text-muted-foreground">Turning Regulatory Conflicts into Compliant Solutions.</p></div>
          <p className="text-sm text-muted-foreground">{DISCLAIMER}</p>
        </div>
        <p className="border-t py-4 text-center text-xs text-muted-foreground">© 2026 LexForge · Prototype with demonstration data</p>
      </footer>
    </div>
  );
}
