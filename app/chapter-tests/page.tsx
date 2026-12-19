import Link from "next/link";
import { chapters, chapterCount } from "@/lib/content";
import { SUBJECTS, SUBJECT_NAMES } from "@/lib/site";

export const metadata = {
  title: "NEET chapter-wise tests",
  description: "Chapter-wise NEET tests for Physics, Chemistry, Botany and Zoology.",
};

export default function ChapterTests() {
  return (
    <>
      <h1>Chapter-wise tests</h1>
      {SUBJECTS.map((s) => (
        <section key={s} id={s}>
          <h2>{SUBJECT_NAMES[s]}</h2>
          <div className="card">
            <ul className="chapters">
              {chapters[s].map((c) => {
                const count = chapterCount(s, c.slug);
                return (
                  <li key={c.slug}>
                    {count > 0 ? (
                      <Link href={`/test/chapter/${s}/${c.slug}`}>{c.name}</Link>
                    ) : (
                      <span className="muted">{c.name}</span>
                    )}
                    <span className="muted small">{count > 0 ? `${count} questions` : "coming soon"}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
