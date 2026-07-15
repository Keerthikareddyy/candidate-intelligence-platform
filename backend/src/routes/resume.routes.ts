import { Router } from "express";
import multer from "multer";

import { extractResumeText } from "../services/resumeParser.service";
import { parseResume } from "../services/resumeStructuredParser";
import { compareResumes } from "../services/comparison.service";

const router = Router();

const storage = multer.diskStorage({
  destination: "src/uploads",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

router.post(
  "/upload",
  upload.fields([
    { name: "previousResume", maxCount: 1 },
    { name: "updatedResume", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const files = req.files as {
        previousResume?: Express.Multer.File[];
        updatedResume?: Express.Multer.File[];
      };

      if (!files.previousResume || !files.updatedResume) {
        return res.status(400).json({
          success: false,
          message: "Both resumes are required.",
        });
      }

      const previousText = await extractResumeText(
        files.previousResume[0].path
      );

      const updatedText = await extractResumeText(
        files.updatedResume[0].path
      );

      const previousResume = parseResume(previousText);
      const updatedResume = parseResume(updatedText);

      const changes = compareResumes(previousResume, updatedResume);

      const overallStatus = changes.some(
        (change) => change.severity === "Important"
      )
        ? "Significant Profile Update"
        : "Minor Profile Update";

      return res.json({
        success: true,
        overallStatus,
        previousResume,
        updatedResume,
        changes,
      });
    } catch (error: any) {
      console.error(error);

      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

export default router;