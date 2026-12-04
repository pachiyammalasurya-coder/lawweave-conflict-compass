// Mock analysis service. Swap these functions for API calls (LLM / RAG / legal DB) later; the shapes stay.
import { BASE_AMENDMENTS, BASE_CONFLICTS, BASE_SPECS, CITATIONS } from "./data";
import type { AnalysisResult, Amendment, ComplianceSpec, FrameworkId, ProductProfile } from "./types";

export function runMockAnalysis(profile: ProductProfile, frameworks: FrameworkId[]): AnalysisResult {
  const sel = new Set(frameworks);
  const conflicts = BASE_CONFLICTS.filter((c) => sel.has(c.lawA) && sel.has(c.lawB));
  const conflictIds = new Set(conflicts.map((c) => c.id));
  const specs = BASE_SPECS.filter((s) => s.addressesConflicts.some((id) => conflictIds.has(id)) || s.id === "SPEC-ENC" || s.id === "SPEC-CLASS")
    .map((s) => ({ ...s, addressesConflicts: s.addressesConflicts.filter((id) => conflictIds.has(id)) }));
  const amendments = BASE_AMENDMENTS.filter((a) => sel.has(a.framework));
  return { id: `RUN-${Date.now().toString(36).toUpperCase()}`, createdAt: new Date().toISOString(), profile, frameworks, conflicts, specs, amendments };
}

/** Re-evaluates specs against an amendment: affected specs get a version bump and an amendment note. */
export function applyAmendment(result: AnalysisResult, amendment: Amendment): { result: AnalysisResult; affected: ComplianceSpec[] } {
  const affectedIds = new Set(amendment.affectedSpecIds);
  const specs = result.specs.map((s) =>
    affectedIds.has(s.id) ? { ...s, version: s.version + 1, steps: [...s.steps, `Update for ${amendment.id}: ${amendment.recommendedChanges.find((r) => r.length > 0) ?? "review"}`] } : s,
  );
  return {
    result: { ...result, specs, amendments: [amendment, ...result.amendments.filter((a) => a.id !== amendment.id)] },
    affected: specs.filter((s) => affectedIds.has(s.id)),
  };
}

export function citationsFor(frameworks: FrameworkId[]) {
  return CITATIONS.filter((c) => frameworks.includes(c.framework));
}
