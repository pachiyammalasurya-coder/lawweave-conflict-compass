import { describe, expect, it } from "vitest";
import { applyAmendment, runMockAnalysis } from "@/lib/lexforge/analysis-service";
import { CITATIONS, DEMO_PROFILE, SIMULATED_AMENDMENT } from "@/lib/lexforge/data";

describe("LexForge rules", () => {
  it("never marks a citation Verified unless it is an exact quotation", () => {
    for (const c of CITATIONS) if (c.status === "Verified") expect(c.textIsQuotation).toBe(true);
  });
  it("only reports conflicts between selected frameworks", () => {
    const r = runMockAnalysis(DEMO_PROFILE, ["GDPR", "HIPAA"]);
    expect(r.conflicts.every((c) => ["GDPR", "HIPAA"].includes(c.lawA) && ["GDPR", "HIPAA"].includes(c.lawB))).toBe(true);
  });
  it("simulated amendment bumps only affected specs", () => {
    const r = runMockAnalysis(DEMO_PROFILE, ["DPDP", "GDPR", "HIPAA"]);
    const { result, affected } = applyAmendment(r, SIMULATED_AMENDMENT);
    expect(affected.length).toBeGreaterThan(0);
    for (const s of result.specs) expect(s.version).toBe(SIMULATED_AMENDMENT.affectedSpecIds.includes(s.id) ? 2 : 1);
    expect(result.amendments[0]?.simulated).toBe(true);
  });
});
