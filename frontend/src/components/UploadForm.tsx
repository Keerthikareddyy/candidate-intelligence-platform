import { useState } from "react";
import { api } from "../services/api";
import ChangeCard from "./ChangeCard";
import type { CompareResponse } from "../types/change";

export default function UploadForm() {
  const [previousResume, setPreviousResume] = useState<File | null>(null);
  const [updatedResume, setUpdatedResume] = useState<File | null>(null);

  const [result, setResult] = useState<CompareResponse | null>(null);

  const upload = async () => {
    if (!previousResume || !updatedResume) {
      alert("Please upload both resumes.");
      return;
    }

    const formData = new FormData();

    formData.append("previousResume", previousResume);
    formData.append("updatedResume", updatedResume);

    try {
      const response = await api.post("/api/resume/upload", formData);

      setResult(response.data);
    } catch (err) {
      console.error(err);
      alert("Comparison failed.");
    }
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          gap: 30,
          marginBottom: 30,
        }}
      >
        <div>
          <p>Previous Resume</p>

          <input
            type="file"
            onChange={(e) =>
              setPreviousResume(e.target.files?.[0] || null)
            }
          />
          {previousResume && <p>{previousResume.name}</p>}
        </div>

        <div>
          <p>Updated Resume</p>

          <input
            type="file"
            onChange={(e) =>
              setUpdatedResume(e.target.files?.[0] || null)
            }
          />
          {updatedResume && <p>{updatedResume.name}</p>}
        </div>
      </div>

      <button
  onClick={upload}
  style={{
    padding: "12px 24px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  }}
>
  Compare Resumes
</button>
      {result && (
  <div
    style={{
      marginTop: 40,
      background: "#f8fafc",
      padding: 20,
      borderRadius: 10,
    }}
  >
    <h2>Comparison Result</h2>

    <h3>{result.overallStatus}</h3>

    <p>
      <strong>Total Changes:</strong> {result.changes.length}
    </p>

    {result.changes.map((change: any, index: number) => (
      <ChangeCard key={index} change={change} />
    ))}
  </div>
)}
    </>
  );
}