import fs from "fs";
import pdf from "pdf-parse";
import mammoth from "mammoth";

export async function extractResumeText(filePath: string): Promise<string> {
  if (filePath.toLowerCase().endsWith(".pdf")) {
    const buffer = fs.readFileSync(filePath);
    const data = await pdf(buffer);
    return data.text;
  }

  if (filePath.toLowerCase().endsWith(".docx")) {
    const result = await mammoth.extractRawText({
      path: filePath,
    });

    return result.value;
  }

  throw new Error("Unsupported file type");
}