import { createContext, useContext, useState, type ReactNode } from "react";
import type { AnalysisResult } from "./types";
import { runMockAnalysis } from "./analysis-service";
import { DEMO_PROFILE } from "./data";

interface Ctx { result: AnalysisResult; setResult: (r: AnalysisResult) => void; hasRun: boolean; setHasRun: (b: boolean) => void }
const LexCtx = createContext<Ctx | null>(null);

// The demo scenario is preloaded so every screen has content; a new analysis replaces it.
const initial = () => ({ ...runMockAnalysis(DEMO_PROFILE, ["DPDP", "GDPR", "CCPA", "HIPAA"]), id: "RUN-DEMO", createdAt: "2026-12-04T00:00:00.000Z" });

export function LexForgeProvider({ children }: { children: ReactNode }) {
  const [result, setResult] = useState<AnalysisResult>(initial);
  const [hasRun, setHasRun] = useState(false);
  return <LexCtx.Provider value={{ result, setResult, hasRun, setHasRun }}>{children}</LexCtx.Provider>;
}
export function useLexForge() {
  const c = useContext(LexCtx);
  if (!c) throw new Error("useLexForge outside provider");
  return c;
}
