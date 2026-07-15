export interface ResumeChange {
    field: string;
    severity: "Important" | "Minor" | "Needs Review";
    message: string;
}