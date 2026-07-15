import { ResumeData } from "../types/resume";
import { ResumeChange } from "../types/change";

export function compareResumes(
  previous: ResumeData,
  updated: ResumeData
): ResumeChange[] {
  const changes: ResumeChange[] = [];

  // Job Title
  if (previous.jobTitle !== updated.jobTitle) {
    changes.push({
      field: "Job Title",
      severity: "Important",
      message: `Changed from "${previous.jobTitle}" to "${updated.jobTitle}"`,
    });
  }

  // Employer
  if (
    previous.employer &&
    updated.employer &&
    previous.employer !== updated.employer
  ) {
    changes.push({
      field: "Employer",
      severity: "Important",
      message: `Employer changed from ${previous.employer} to ${updated.employer}`,
    });
  }

  // Location
  if (
    previous.location &&
    updated.location &&
    previous.location !== updated.location
  ) {
    changes.push({
      field: "Location",
      severity: "Needs Review",
      message: `Location changed from ${previous.location} to ${updated.location}`,
    });
  }

  // Experience
  if (updated.experienceYears > previous.experienceYears) {
    changes.push({
      field: "Experience",
      severity: "Minor",
      message: `Experience increased from ${previous.experienceYears} to ${updated.experienceYears} years`,
    });
  }

  // Skills Added
  const addedSkills = updated.skills.filter(
    (skill) => !previous.skills.includes(skill)
  );

  if (addedSkills.length) {
    changes.push({
      field: "Skills",
      severity: "Important",
      message: `Added skills: ${addedSkills.join(", ")}`,
    });
  }

  // Skills Removed
  const removedSkills = previous.skills.filter(
    (skill) => !updated.skills.includes(skill)
  );

  if (removedSkills.length) {
    changes.push({
      field: "Skills",
      severity: "Minor",
      message: `Removed skills: ${removedSkills.join(", ")}`,
    });
  }

  // Education
  if (
    JSON.stringify(previous.education) !==
    JSON.stringify(updated.education)
  ) {
    changes.push({
      field: "Education",
      severity: "Needs Review",
      message: "Education details changed.",
    });
  }

  // Experience Section
  if (
    JSON.stringify(previous.experience) !==
    JSON.stringify(updated.experience)
  ) {
    changes.push({
      field: "Projects",
      severity: "Minor",
      message: "Project/experience section updated.",
    });
  }

  return changes;
}