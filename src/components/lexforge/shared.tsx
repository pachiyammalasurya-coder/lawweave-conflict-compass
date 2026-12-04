import { Scale, ShieldAlert, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AgentStatus, ConflictStatus, Severity, VerificationStatus } from "@/lib/lexforge/types";

export const DISCLAIMER =
  "LexForge provides compliance-engineering drafts and informational analysis, not formal legal counsel. All legal interpretations and proposed architectures require appropriate review by qualified legal professionals.";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-gold text-accent-foreground shadow-gold"><Scale className="h-4 w-4" /></span>
      <span className={cn("font-serif text-lg font-bold tracking-[0.18em]", light ? "text-primary-foreground" : "text-foreground")}>LEXFORGE</span>
    </span>
  );
}

const pill = "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap";

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const map = {
    Verified: ["bg-success/15 text-success", CheckCircle2],
    Unverified: ["bg-warning/25 text-warning-foreground", AlertTriangle],
    "Source mismatch": ["bg-destructive/15 text-destructive", XCircle],
  } as const;
  const [cls, Icon] = map[status];
  return <span className={cn(pill, cls)}><Icon className="h-3 w-3" />{status === "Unverified" ? "UNVERIFIED" : status === "Verified" ? "VERIFIED" : "SOURCE MISMATCH"}</span>;
}

export function SeverityBadge({ severity }: { severity: Severity }) {
  const cls = severity === "High" ? "bg-destructive/15 text-destructive" : severity === "Medium" ? "bg-warning/25 text-warning-foreground" : "bg-muted text-muted-foreground";
  return <span className={cn(pill, cls)}>{severity}</span>;
}

export function StatusBadge({ status }: { status: ConflictStatus | AgentStatus }) {
  const cls: Record<string, string> = {
    Potential: "bg-accent/20 text-accent-foreground", Verified: "bg-success/15 text-success", Unresolved: "bg-destructive/15 text-destructive",
    Pending: "bg-muted text-muted-foreground", Processing: "bg-accent/25 text-accent-foreground", Completed: "bg-success/15 text-success", Failed: "bg-destructive/15 text-destructive",
  };
  return <span className={cn(pill, cls[status])}>{status}</span>;
}

export function DemoTag({ children = "DEMO DATA" }: { children?: string }) {
  return <span className={cn(pill, "border border-accent/60 bg-accent/10 text-accent-foreground tracking-wider")}>{children}</span>;
}

export function Disclaimer({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-3 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm text-foreground", className)}>
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-accent-foreground" />
      <p>{DISCLAIMER}</p>
    </div>
  );
}

export function PageHeader({ eyebrow, title, desc, actions }: { eyebrow: string; title: string; desc: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        <h1 className="mt-1 font-serif text-3xl font-bold text-foreground">{title}</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{desc}</p>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
