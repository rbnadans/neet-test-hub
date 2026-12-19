import Link from "next/link";
import { notFound } from "next/navigation";
import TestRunner from "@/components/TestRunner";
import { chapters, chapterQuestions, getChapter, isSubject } from "@/lib/content";
import { SUBJECTS, SUBJECT_NAMES } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SUBJECTS.flatMap((s) =>
    chapters[s]
      .filter((c) => chapterQuestions(s, c.slug).length > 0)
      .map((c) => ({ subject: s, chapter: c.slug }))
  );
}

export function generateMetadata({ params }: { params: { subject: string; chapter: string } }) {
  if (!isSubject(params.subject)) return {};
  const c = getChapter(params.subject, params.chapter);
  return c ? { title: `${c.name} test (${SUBJECT_NAMES[params.subject]})` } : {};
}

export default function ChapterTestPage({ params }: { params: { subject: string; chapter: string } }) {
  if (!isSubject(params.subject)) notFound();
  const chapter = getChapter(params.subject, params.chapter);
  if (!chapter) notFound();
  const qs = chapterQuestions(params.subject, params.chapter);
  if (qs.length === 0) notFound();

  // About 1.5 minutes per question, at least 5 minutes
  const durationMin = Math.max(5, Math.round(qs.length * 1.5));

  return (
    <>
      <p className="crumbs"><Link href="/chapter-tests">Chapter tests</Link> › {SUBJECT_NAMES[params.subject]}</p>
      <TestRunner
        id={`chapter:${params.subject}:${params.chapter}`}
        title={chapter.name}
        questions={qs}
        durationMin={durationMin}
      />
    </>
  );
}
