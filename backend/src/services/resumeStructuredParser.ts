import { ResumeData } from "../types/resume";
import { extractSection } from "./sectionExtractor";

export function parseResume(text: string): ResumeData {
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const resume: ResumeData = {
    name: "",
    jobTitle: "",
    employer: "",
    location: "",
    experienceYears: 0,
    skills: [],
    education: [],
    experience: [],
    rawText: text,
  };

  // Name
  resume.name = lines[0] || "";

  // Job Title
  resume.jobTitle = lines[1] || "";

  // Skills
  const skillsSection = extractSection(text, "SKILLS");

  resume.skills = [
    ...new Set(
      skillsSection
        .split("\n")
        .map((s) => s.trim())
        .filter((s) => s.length > 2)
        .filter(
          (s) =>
            ![
              "Frontend Technologies",
              "Backend Technologies",
              "Programming Languages",
              "Databases",
              "Tools",
              "Tools & Platforms",
              "AI/ML Knowledge",
              "Web Technologies",
            ].includes(s)
        )
    ),
  ];

  // Education
  const educationSection = extractSection(text, "EDUCATION");

  resume.education = educationSection
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  // Experience
  const experienceSection = extractSection(text, "PROJECT EXPERIENCE");

  resume.experience = experienceSection
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  // Employer (basic extraction)
  const employerMatch = text.match(
    /(ABC Technologies|XYZ Solutions|Infosys|TCS|Wipro|Accenture|Cognizant)/i
  );

  if (employerMatch) {
    resume.employer = employerMatch[0];
  }

  // Location
  const locationMatch = text.match(
    /(Hyderabad|Bengaluru|Bangalore|Chennai|Pune|Mumbai|Delhi|Noida|Gurgaon)/i
  );

  if (locationMatch) {
    resume.location = locationMatch[0];
  }

  // Experience Years
  const experienceMatch = text.match(
    /(\d+)\+?\s*(years|year)/i
  );

  if (experienceMatch) {
    resume.experienceYears = Number(experienceMatch[1]);
  }

  return resume;
}