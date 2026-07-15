import express from "express";
import cors from "cors";
import resumeRoutes from "./routes/resume.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/resume", resumeRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Candidate Profile Change Tracker API Running 🚀",
  });
});

export default app;