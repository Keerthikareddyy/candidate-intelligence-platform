export function extractSection(text: string, heading: string): string {
  const headings = [
    "CAREER OBJECTIVE",
    "SKILLS",
    "PROJECT EXPERIENCE",
    "EDUCATION",
    "CERTIFICATES",
    "EXTRACURRICULAR",
    "PERSONAL STRENGTHS",
  ];

  const upperText = text.toUpperCase();

  const start = upperText.indexOf(heading.toUpperCase());

  if (start === -1) return "";

  const remaining = text.substring(start + heading.length);

  let end = remaining.length;

  for (const h of headings) {
    if (h === heading.toUpperCase()) continue;

    const index = remaining.toUpperCase().indexOf(h);

    if (index !== -1 && index < end) {
      end = index;
    }
  }

  return remaining.substring(0, end).trim();
}