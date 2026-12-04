// Structured data models. Shapes are API-ready: a future backend (RAG, LLM, legal DB) returns these.
export type JurisdictionId = "IN" | "EU" | "US";
export type FrameworkId = "DPDP" | "GDPR" | "CCPA" | "HIPAA";
export type Severity = "High" | "Medium" | "Low";
export type ConflictStatus = "Potential" | "Verified" | "Unresolved";
export type VerificationStatus = "Verified" | "Unverified" | "Source mismatch";
export type AgentStatus = "Pending" | "Processing" | "Completed" | "Failed";

export interface Jurisdiction { id: JurisdictionId; name: string; flag: string; region: string }
export interface LegalFramework {
  id: FrameworkId; jurisdiction: JurisdictionId; name: string; shortName: string;
  year: number; officialUrl: string; scope: string;
}
export interface Citation {
  id: string; framework: FrameworkId; actName: string; section: string;
  /** Exact statutory text ONLY when status is Verified; otherwise a labelled summary. */
  text: string; textIsQuotation: boolean;
  sourceUrl: string; documentVersion: string; status: VerificationStatus; note: string;
}
export interface Conflict {
  id: string; lawA: FrameworkId; lawB: FrameworkId; jurisdictions: JurisdictionId[];
  topic: string; requirementA: string; requirementB: string; explanation: string;
  exceptions: string; uncertainty: string;
  severity: Severity; status: ConflictStatus; citationIds: string[]; specIds: string[];
}
export interface ComplianceSpec {
  id: string; component: string; icon: string; summary: string; steps: string[];
  addressesConflicts: string[]; citationIds: string[];
  protectsRights: string[]; weakensMandatoryRight: boolean; riskNote?: string; version: number;
}
export interface Amendment {
  id: string; framework: FrameworkId; title: string; date: string;
  previousProvision: string; updatedProvision: string; affectedSpecIds: string[];
  severity: Severity; recommendedChanges: string[]; simulated: boolean;
}
export interface AgentActivity {
  id: string; name: string; role: string; task: string; status: AgentStatus;
  progress: number; output: string;
}
export interface ProductProfile {
  companyName: string; industry: string; productName: string; description: string;
  dataTypes: string; storageRegions: string; purposes: string; transfers: string; audit: string;
}
export interface AnalysisResult {
  id: string; createdAt: string; profile: ProductProfile; frameworks: FrameworkId[];
  conflicts: Conflict[]; specs: ComplianceSpec[]; amendments: Amendment[];
}
