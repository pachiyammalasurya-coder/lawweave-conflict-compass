import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Eye, FileText } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { PageHeader, SeverityBadge, StatusBadge, DemoTag, Disclaimer } from "@/components/lexforge/shared";
import { CitationCard } from "@/components/lexforge/CitationPanel";
import { CITATIONS, JURISDICTIONS, fw } from "@/lib/lexforge/data";
import { useLexForge } from "@/lib/lexforge/store";
import { pageHead } from "@/lib/lexforge/seo";
import type { Conflict } from "@/lib/lexforge/types";

export const Route = createFileRoute("/_workspace/conflicts")({
  head: pageHead("Conflict Report", "Potential and verified regulatory conflicts across selected jurisdictions, with severity, status and citations."),
  component: Conflicts,
});

function Filter({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-full bg-card sm:w-44" aria-label={label}><SelectValue /></SelectTrigger>
      <SelectContent><SelectItem value="all">All {label.toLowerCase()}</SelectItem>{options.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
    </Select>
  );
}

function Conflicts() {
  const { result } = useLexForge();
  const [j, setJ] = useState("all"); const [sev, setSev] = useState("all"); const [st, setSt] = useState("all");
  const [open, setOpen] = useState<Conflict | null>(null);
  const list = result.conflicts.filter((c) => (j === "all" || c.jurisdictions.includes(j as never)) && (sev === "all" || c.severity === sev) && (st === "all" || c.status === st));
  const sevData = (["High", "Medium", "Low"] as const).map((s, i) => ({ name: s, value: result.conflicts.filter((c) => c.severity === s).length, fill: `var(--chart-${[3, 5, 2][i]})` }));
  const stData = (["Potential", "Verified", "Unresolved"] as const).map((s) => ({ name: s, count: result.conflicts.filter((c) => c.status === s).length }));

  return (
    <>
      <PageHeader eyebrow="Step 3 · Findings" title="Conflict Report" desc="Different obligations are not automatically contradictions. Potential conflicts are separated from verified assessments."
        actions={<Button asChild className="bg-gold text-accent-foreground hover:opacity-90"><Link to="/citations">Citation verification<ArrowRight className="h-4 w-4" /></Link></Button>} />
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5 shadow-card"><p className="text-sm text-muted-foreground">Conflicts identified</p><p className="mt-1 font-serif text-4xl font-bold">{result.conflicts.length}</p><DemoTag /></div>
        <div className="rounded-2xl border bg-card p-4 shadow-card"><p className="text-sm text-muted-foreground">By severity</p>
          <div className="h-28"><ResponsiveContainer><PieChart><Pie data={sevData} dataKey="value" innerRadius={28} outerRadius={48}>{sevData.map((d) => <Cell key={d.name} fill={d.fill} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div></div>
        <div className="rounded-2xl border bg-card p-4 shadow-card"><p className="text-sm text-muted-foreground">By status</p>
          <div className="h-28"><ResponsiveContainer><BarChart data={stData}><XAxis dataKey="name" tick={{ fontSize: 11 }} /><YAxis allowDecimals={false} width={20} tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="count" fill="var(--chart-2)" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
      </div>
      <div className="mb-5 flex flex-col gap-2 sm:flex-row">
        <Filter label="Jurisdictions" value={j} onChange={setJ} options={JURISDICTIONS.map((x) => [x.id, x.name])} />
        <Filter label="Severities" value={sev} onChange={setSev} options={[["High", "High"], ["Medium", "Medium"], ["Low", "Low"]]} />
        <Filter label="Statuses" value={st} onChange={setSt} options={[["Potential", "Potential"], ["Verified", "Verified"], ["Unresolved", "Unresolved"]]} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {list.map((c) => (
          <article key={c.id} className="flex flex-col rounded-2xl border bg-card p-5 shadow-card">
            <div className="flex flex-wrap items-center gap-2"><span className="font-mono text-xs font-semibold text-muted-foreground">{c.id}</span><SeverityBadge severity={c.severity} /><StatusBadge status={c.status} /><span className="ml-auto text-sm">{c.jurisdictions.map((id) => JURISDICTIONS.find((x) => x.id === id)?.flag).join(" ")}</span></div>
            <h3 className="mt-2 font-serif text-xl font-bold">{c.topic}</h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {[[c.lawA, c.requirementA], [c.lawB, c.requirementB]].map(([law, req]) => (
                <div key={law} className="rounded-lg bg-muted p-3"><p className="text-xs font-bold uppercase tracking-wider text-secondary">{fw(law!).shortName}</p><p className="mt-1 text-sm">{req}</p></div>
              ))}
            </div>
            <p className="mt-3 flex-1 text-sm text-muted-foreground">{c.explanation}</p>
            <Button variant="outline" className="mt-4 self-start" onClick={() => setOpen(c)}><Eye className="h-4 w-4" />View Details</Button>
          </article>
        ))}
        {list.length === 0 && <p className="text-sm text-muted-foreground">No conflicts match these filters.</p>}
      </div>
      <Disclaimer className="mt-6" />
      <Sheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
          {open && <>
            <SheetHeader><SheetTitle className="font-serif text-2xl">{open.id} · {open.topic}</SheetTitle><SheetDescription>{fw(open.lawA).shortName} vs {fw(open.lawB).shortName}</SheetDescription></SheetHeader>
            <div className="space-y-4 px-4 pb-6 text-sm">
              <div className="flex gap-2"><SeverityBadge severity={open.severity} /><StatusBadge status={open.status} /><DemoTag /></div>
              <div><p className="font-semibold">Applicable exceptions</p><p className="text-muted-foreground">{open.exceptions}</p></div>
              <div><p className="font-semibold">Legal uncertainty</p><p className="text-muted-foreground">{open.uncertainty}</p></div>
              <div><p className="mb-2 flex items-center gap-1.5 font-semibold"><FileText className="h-4 w-4" />Citations</p><div className="space-y-3">{CITATIONS.filter((x) => open.citationIds.includes(x.id)).map((x) => <CitationCard key={x.id} c={x} />)}</div></div>
              <Button asChild className="w-full bg-gold text-accent-foreground hover:opacity-90"><Link to="/architecture">See proposed architecture<ArrowRight className="h-4 w-4" /></Link></Button>
            </div>
          </>}
        </SheetContent>
      </Sheet>
    </>
  );
}
