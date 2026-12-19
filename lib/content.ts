import chaptersJson from "@/content/chapters.json";
import questionsJson from "@/content/questions.json";
import mocksJson from "@/content/mocks.json";
import { SUBJECTS, type SubjectKey } from "./site";

export type Question = {
  id: string;
  subject: SubjectKey;
  chapter: string;
  q: string;
  options: string[];
  answer: number;
  explanation: string;
};
export type Chapter = { slug: string; name: string };
export type Mock = {
  id: string;
  title: string;
  description: string;
  durationMin: number;
  questionIds: string[];
};

export const chapters = chaptersJson as Record<SubjectKey, Chapter[]>;
export const questions = questionsJson as Question[];
export const mocks = mocksJson as Mock[];

export function isSubject(s: string): s is SubjectKey {
  return (SUBJECTS as readonly string[]).includes(s);
}

export function chapterQuestions(subject: SubjectKey, chapter: string) {
  return questions.filter((q) => q.subject === subject && q.chapter === chapter);
}

export function chapterCount(subject: SubjectKey, chapter: string) {
  return chapterQuestions(subject, chapter).length;
}

export function getChapter(subject: SubjectKey, slug: string) {
  return chapters[subject].find((c) => c.slug === slug);
}

export function mockQuestions(mock: Mock): Question[] {
  const byId = new Map(questions.map((q) => [q.id, q]));
  return mock.questionIds.map((id) => byId.get(id)).filter(Boolean) as Question[];
}
