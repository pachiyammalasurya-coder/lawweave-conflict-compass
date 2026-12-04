import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, RefreshCw, FileSearch, Swords, BadgeCheck, Network, ShieldCheck, Radar, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PageHeader, StatusBadge, DemoTag } from "@/components/lexforge/shared";
import { AGENTS } from "@/lib/lexforge/data";
import { useLexForge } from "@/lib/lexforge/store";
import { citationsFor } from "@/lib/lexforge/analysis-service";
import { pageHead } from "@/lib/lexforge/seo";
import { cn } from "@/lib/utils";
import type { AgentActivity } from "@/lib/lexforge/types";

export const Route = createFileRoute("/_workspace/agents")({
  head: pageHead("Multi-Agent Activity", "Watch the six LexForge agents retrieve law, detect conflicts, verify citations and draft architecture."),
  component: Agents,
});
const ICONS = [FileSearch, Swords, BadgeCheck, Network, ShieldCheck, Radar];

function Agents() {
  const { result } = useLexForge();
  const [tick, setTick] = useState(0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    setTick(0);
    const t = setInterval(() => setTick((v) => (v >= 60 ? v : v + 1)), 90);
    return () => clearInterval(t);
  }, [run]);

  const cites = citationsFor(result.frameworks);
  const outputs = [
    `${cites.length} provisions retrieved across ${result.frameworks.length} frameworks`,
    `${result.conflicts.length} obligation pairs flagged · ${result.conflicts.filter((c) => c.status === "Verified").length} verified`,
    `${cites.filter((c) => c.status === "Verified").length} verified · ${cites.filter((c) => c.status === "Unverified").length} unverified · ${cites.filter((c) => c.status === "Source mismatch").length} source mismatch`,
    `${result.specs.filter((s) => !s.weakensMandatoryRight).length} specifications drafted`,
    `${result.specs.filter((s) => s.weakensMandatoryRight).length} proposal(s) rejected for weakening mandatory rights`,
    `${result.amendments.length} amendments tracked; monitoring active`,
  ];
  const agents: AgentActivity[] = AGENTS.map((a, i) => {
    const p = Math.max(0, Math.min(100, (tick - i * 8) * 7));
    return { ...a, progress: p, output: outputs[i] ?? a.output, status: p >= 100 ? "Completed" : p > 0 ? "Processing" : "Pending" };
  });
  const done = agents.every((a) => a.status === "Completed");

  return (
    <>
      <PageHeader eyebrow="Step 2 · Pipeline" title="Multi-Agent Activity" desc={`Run ${result.id} for ${result.profile.companyName} — ${result.profile.productName}.`}
        actions={<>
          <Button variant="outline" onClick={() => setRun(run + 1)}><RefreshCw className="h-4 w-4" />Re-run pipeline</Button>
          <Button asChild variant={done ? "default" : "outline"} className={done ? "bg-gold text-accent-foreground hover:opacity-90" : ""}><Link to="/conflicts">View Conflict Report<ArrowRight className="h-4 w-4" /></Link></Button>
        </>} />
      <div className="mb-4"><DemoTag>SIMULATED AGENT RUN</DemoTag></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {agents.map((a, i) => { const Icon = ICONS[i] ?? Bot; return (
          <div key={a.id} className={cn("rounded-2xl border bg-card p-5 shadow-card transition-all", a.status === "Processing" && "border-accent ring-2 ring-accent/30")}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 items-center gap-3">
                <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-lg", a.status === "Completed" ? "bg-primary text-accent" : "bg-muted text-muted-foreground")}><Icon className={cn("h-5 w-5", a.status === "Processing" && "animate-pulse")} /></span>
                <div className="min-w-0"><p className="text-xs text-muted-foreground">Agent {i + 1}</p><h3 className="truncate font-semibold uppercase tracking-wide">{a.name}</h3></div>
              </div>
              <StatusBadge status={a.status} />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{a.role}</p>
            <p className="mt-3 text-xs font-medium">Current task: <span className="text-muted-foreground">{a.task}</span></p>
            <Progress value={a.progress} className="mt-2 h-2" />
            <p className="mt-3 min-h-10 rounded-lg bg-muted p-2 text-xs">{a.status === "Completed" ? a.output : a.status === "Processing" ? "Working…" : "Waiting for upstream agent"}</p>
          </div>); })}
      </div>
    </>
  );
}
