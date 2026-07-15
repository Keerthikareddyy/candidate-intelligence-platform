export type Severity = "Important" | "Minor" | "Needs Review";

export interface ResumeChange {
  field: string;
  severity: Severity;
  message: string;
}

export interface CompareResponse {
  success: boolean;
  overallStatus: string;
  previousResume: unknown;
  updatedResume: unknown;
  changes: ResumeChange[];
}

export {};