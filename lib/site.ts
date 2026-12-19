// Edit these to brand your own platform.
export const SITE_NAME = "NEET Test Hub";
export const SITE_TAGLINE = "Free chapter-wise tests and full-length mock tests for NEET.";
export const CONTACT_EMAIL = "you@example.com";

// NEET marking scheme
export const MARKS_CORRECT = 4;
export const MARKS_WRONG = -1;

export const SUBJECTS = ["physics", "chemistry", "botany", "zoology"] as const;
export type SubjectKey = (typeof SUBJECTS)[number];

export const SUBJECT_NAMES: Record<SubjectKey, string> = {
  physics: "Physics",
  chemistry: "Chemistry",
  botany: "Biology: Botany",
  zoology: "Biology: Zoology",
};
