import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ClipboardList, Bot, Swords, BadgeCheck, Network, History } from "lucide-react";
import { Logo, DISCLAIMER } from "@/components/lexforge/shared";
import { useLexForge } from "@/lib/lexforge/store";

const NAV = [
  { to: "/analyze", label: "Analysis", icon: ClipboardList },
  { to: "/agents", label: "Agent Activity", icon: Bot },
  { to: "/conflicts", label: "Conflict Report", icon: Swords },
  { to: "/citations", label: "Citations", icon: BadgeCheck },
  { to: "/architecture", label: "Architecture", icon: Network },
  { to: "/amendments", label: "Amendments", icon: History },
] as const;

export const Route = createFileRoute("/_workspace")({ component: Layout });

function Layout() {
  const [open, setOpen] = useState(false);
  const { result } = useLexForge();
  const nav = (
    <nav className="flex flex-col gap-1">
      {NAV.map(({ to, label, icon: Icon }, i) => (
        <Link key={to} to={to} onClick={() => setOpen(false)}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground font-semibold" }}>
          <span className="w-4 text-xs text-sidebar-primary">{i + 1}</span><Icon className="h-4 w-4" />{label}
        </Link>
      ))}
    </nav>
  );
  const runCard = (
    <div className="mt-auto rounded-xl border border-sidebar-border bg-sidebar-accent/60 p-3 text-xs text-sidebar-foreground/80">
      <p className="font-semibold text-sidebar-primary">{result.id}</p>
      <p className="mt-0.5 truncate">{result.profile.companyName} · {result.profile.productName}</p>
      <p className="mt-2 leading-relaxed text-sidebar-foreground/60">{DISCLAIMER.slice(0, 92)}…</p>
    </div>
  );
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col gap-6 bg-sidebar p-5 lg:flex">
        <Link to="/"><Logo light /></Link>{nav}{runCard}
      </aside>
      <header className="sticky top-0 z-30 flex items-center justify-between bg-sidebar px-4 py-3 lg:hidden">
        <Link to="/"><Logo light /></Link>
        <button aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="rounded-md p-2 text-sidebar-foreground">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>
      {open && <div className="fixed inset-x-0 top-14 z-20 flex flex-col gap-4 bg-sidebar p-4 shadow-card lg:hidden">{nav}</div>}
      <main className="px-4 py-6 sm:px-8 sm:py-8 lg:ml-64"><div className="mx-auto max-w-7xl animate-in fade-in duration-300"><Outlet /></div></main>
    </div>
  );
}
