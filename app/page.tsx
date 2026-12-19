import Link from "next/link";
import { chapters, questions, mocks } from "@/lib/content";
import { SITE_NAME, SITE_TAGLINE, SUBJECTS, SUBJECT_NAMES } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>{SITE_NAME}</h1>
        <p>{SITE_TAGLINE}</p>
        <div className="row">
          <Link className="btn primary" href="/mock-tests">Take a mock test</Link>
          <Link className="btn" href="/chapter-tests">Chapter-wise tests</Link>
        </div>
        <p className="muted">{questions.length} questions · {mocks.length} mock test{mocks.length === 1 ? "" : "s"}</p>
      </section>

      <h2>Practice by subject</h2>
      <div className="grid">
        {SUBJECTS.map((s) => {
          const withQs = chapters[s].filter((c) => questions.some((q) => q.subject === s && q.chapter === c.slug)).length;
          return (
            <Link key={s} href={`/chapter-tests#${s}`} className="card linkcard">
              <h3>{SUBJECT_NAMES[s]}</h3>
              <p className="muted">{chapters[s].length} chapters · {withQs} with tests</p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
