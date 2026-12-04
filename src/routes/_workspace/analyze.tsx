import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles, RotateCcw, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { PageHeader, Disclaimer, DemoTag } from "@/components/lexforge/shared";
import { FRAMEWORKS, JURISDICTIONS, DEMO_PROFILE } from "@/lib/lexforge/data";
import { runMockAnalysis } from "@/lib/lexforge/analysis-service";
import { useLexForge } from "@/lib/lexforge/store";
import { pageHead } from "@/lib/lexforge/seo";
import { cn } from "@/lib/utils";
import type { FrameworkId, JurisdictionId, ProductProfile } from "@/lib/lexforge/types";

export const Route = createFileRoute("/_workspace/analyze")({
  head: pageHead("Analysis Dashboard", "Select jurisdictions and frameworks and describe your product to start a regulatory conflict analysis."),
  component: Analyze,
});

const FIELDS: { key: keyof ProductProfile; label: string; long?: boolean }[] = [
  { key: "companyName", label: "Company name" }, { key: "industry", label: "Industry" }, { key: "productName", label: "Product name" },
  { key: "description", label: "Product description", long: true }, { key: "dataTypes", label: "Types of data collected", long: true },
  { key: "storageRegions", label: "Data storage regions" }, { key: "purposes", label: "Processing purposes", long: true },
  { key: "transfers", label: "International data transfers", long: true }, { key: "audit", label: "Audit requirements", long: true },
];

function Analyze() {
  const { setResult, setHasRun } = useLexForge();
  const navigate = useNavigate();
  const [juris, setJuris] = useState<JurisdictionId[]>(["IN", "EU", "US"]);
  const [fws, setFws] = useState<FrameworkId[]>(["DPDP", "GDPR", "CCPA", "HIPAA"]);
  const [profile, setProfile] = useState<ProductProfile>(DEMO_PROFILE);
  const empty: ProductProfile = { companyName: "", industry: "", productName: "", description: "", dataTypes: "", storageRegions: "", purposes: "", transfers: "", audit: "" };

  const toggleJ = (id: JurisdictionId) => {
    const on = juris.includes(id);
    setJuris(on ? juris.filter((j) => j !== id) : [...juris, id]);
    const ids = FRAMEWORKS.filter((f) => f.jurisdiction === id).map((f) => f.id);
    setFws(on ? fws.filter((f) => !ids.includes(f)) : [...new Set([...fws, ...ids])]);
  };
  const toggleF = (id: FrameworkId) => setFws(fws.includes(id) ? fws.filter((f) => f !== id) : [...fws, id]);

  const analyze = () => {
    if (fws.length < 2) return toast.error("Select at least two frameworks to compare.");
    if (!profile.companyName.trim() || !profile.productName.trim()) return toast.error("Enter a company and product name.");
    setResult(runMockAnalysis(profile, fws));
    setHasRun(true);
    navigate({ to: "/agents" });
  };

  return (
    <>
      <PageHeader eyebrow="Step 1 · Input" title="Analysis Dashboard" desc="Choose the regulatory frameworks in scope and describe your product. The Global HealthTech demo is prefilled."
        actions={<>
          <Button variant="outline" onClick={() => setProfile(empty)}><RotateCcw className="h-4 w-4" />Clear form</Button>
          <Button variant="outline" onClick={() => setProfile(DEMO_PROFILE)}>Load demo</Button>
        </>} />
      <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <div className="space-y-6">
          <section className="rounded-2xl border bg-card p-5 shadow-card">
            <h2 className="font-semibold">Jurisdictions</h2>
            <div className="mt-3 grid gap-2">
              {JURISDICTIONS.map((j) => { const on = juris.includes(j.id); return (
                <button key={j.id} onClick={() => toggleJ(j.id)} aria-pressed={on}
                  className={cn("flex items-center gap-3 rounded-xl border p-3 text-left transition-all", on ? "border-accent bg-accent/10" : "hover:bg-muted")}>
                  <span className="text-2xl">{j.flag}</span><span className="flex-1 font-medium">{j.name}</span>
                  {on && <Check className="h-4 w-4 text-accent-foreground" />}
                </button>); })}
            </div>
          </section>
          <section className="rounded-2xl border bg-card p-5 shadow-card">
            <h2 className="font-semibold">Frameworks</h2>
            <div className="mt-3 space-y-3">
              {FRAMEWORKS.filter((f) => juris.includes(f.jurisdiction)).map((f) => (
                <label key={f.id} className="flex cursor-pointer gap-3 rounded-lg p-2 hover:bg-muted">
                  <Checkbox checked={fws.includes(f.id)} onCheckedChange={() => toggleF(f.id)} className="mt-0.5" />
                  <span className="min-w-0"><span className="block text-sm font-medium">{f.name}</span><span className="block text-xs text-muted-foreground">{f.scope}</span></span>
                </label>
              ))}
              {juris.length === 0 && <p className="text-sm text-muted-foreground">Select a jurisdiction to see its frameworks.</p>}
            </div>
          </section>
        </div>
        <section className="rounded-2xl border bg-card p-5 shadow-card sm:p-6">
          <div className="flex items-center justify-between gap-2"><h2 className="font-semibold">Product information</h2><DemoTag>DEMO SCENARIO</DemoTag></div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <div key={f.key} className={cn("space-y-1.5", f.long && "sm:col-span-2")}>
                <Label htmlFor={f.key}>{f.label}</Label>
                {f.long
                  ? <Textarea id={f.key} rows={2} value={profile[f.key]} onChange={(e) => setProfile({ ...profile, [f.key]: e.target.value })} />
                  : <Input id={f.key} value={profile[f.key]} onChange={(e) => setProfile({ ...profile, [f.key]: e.target.value })} />}
              </div>
            ))}
          </div>
          <Button onClick={analyze} size="lg" className="mt-6 h-14 w-full bg-gold text-base font-bold tracking-[0.2em] text-accent-foreground shadow-gold hover:opacity-90">
            <Sparkles className="h-5 w-5" />ANALYZE
          </Button>
          <p className="mt-2 text-center text-xs text-muted-foreground">{fws.length} frameworks selected · prototype runs on demonstration data</p>
        </section>
      </div>
      <Disclaimer className="mt-6" />
    </>
  );
}
