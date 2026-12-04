import { ExternalLink, Info } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { CITATIONS } from "@/lib/lexforge/data";
import { VerificationBadge } from "./shared";
import type { Citation } from "@/lib/lexforge/types";

export function CitationCard({ c }: { c: Citation }) {
  return (
    <div className="rounded-xl border bg-card p-4 shadow-card">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.actName}</p>
          <p className="font-semibold text-foreground">{c.section}</p>
        </div>
        <VerificationBadge status={c.status} />
      </div>
      <div className="mt-3 rounded-lg bg-muted p-3 text-sm">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.textIsQuotation ? "Original statutory wording" : "Plain-language summary — not statutory text"}</p>
        <p className={c.textIsQuotation ? "font-serif italic" : ""}>{c.text}</p>
      </div>
      <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-xs">
        <dt className="text-muted-foreground">Version</dt><dd>{c.documentVersion}</dd>
        <dt className="text-muted-foreground">Source</dt>
        <dd><a href={c.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 break-all text-secondary underline">{c.sourceUrl}<ExternalLink className="h-3 w-3 shrink-0" /></a></dd>
      </dl>
      <p className="mt-2 flex gap-1.5 text-xs text-muted-foreground"><Info className="mt-0.5 h-3 w-3 shrink-0" />{c.note}</p>
    </div>
  );
}

export function CitationPanel({ ids, title, open, onOpenChange }: { ids: string[]; title: string; open: boolean; onOpenChange: (o: boolean) => void }) {
  const items = CITATIONS.filter((c) => ids.includes(c.id));
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="font-serif text-xl">Citation verification</SheetTitle>
          <SheetDescription>{title}</SheetDescription>
        </SheetHeader>
        <div className="mt-4 space-y-3 px-4 pb-6">
          {items.map((c) => <CitationCard key={c.id} c={c} />)}
          <p className="text-xs text-muted-foreground">A citation is marked Verified only after its source and quoted text are checked against the official statutory document. LexForge never invents legal references.</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
