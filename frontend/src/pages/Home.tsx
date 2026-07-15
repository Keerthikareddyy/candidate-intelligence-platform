import UploadForm from "../components/UploadForm";

export default function Home() {
  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "40px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        Candidate Profile Change Tracker
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#666",
          marginBottom: "40px",
        }}
      >
        Upload two resumes and compare profile changes.
      </p>

      <UploadForm />
    </div>
  );
}