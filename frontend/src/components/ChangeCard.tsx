import type { ResumeChange } from "../types/change";

interface Props {
  change: ResumeChange;
}

export default function ChangeCard({ change }: Props) {
  const color =
    change.severity === "Important"
      ? "#ef4444"
      : change.severity === "Minor"
      ? "#f59e0b"
      : "#3b82f6";

  return (
    <div
      style={{
        borderLeft: `6px solid ${color}`,
        background: "white",
        padding: "16px",
        marginBottom: "15px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      <h3>{change.field}</h3>

      <strong style={{ color }}>{change.severity}</strong>

      <p>{change.message}</p>
    </div>
  );
}