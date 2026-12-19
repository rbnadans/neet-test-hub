"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Question } from "@/lib/content";
import { MARKS_CORRECT, MARKS_WRONG, SUBJECT_NAMES, SUBJECTS } from "@/lib/site";

type Props = { id: string; title: string; questions: Question[]; durationMin: number };

type Tally = { correct: number; wrong: number; skipped: number; marks: number; max: number };
const empty = (): Tally => ({ correct: 0, wrong: 0, skipped: 0, marks: 0, max: 0 });

function evaluate(questions: Question[], answers: (number | null)[]) {
  const total = empty();
  const bySubject: Record<string, Tally> = {};
  questions.forEach((q, i) => {
    const t = (bySubject[q.subject] ??= empty());
    t.max += MARKS_CORRECT;
    total.max += MARKS_CORRECT;
    const a = answers[i];
    if (a === null) {
      t.skipped++; total.skipped++;
    } else if (a === q.answer) {
      t.correct++; total.correct++; t.marks += MARKS_CORRECT; total.marks += MARKS_CORRECT;
    } else {
      t.wrong++; total.wrong++; t.marks += MARKS_WRONG; total.marks += MARKS_WRONG;
    }
  });
  return { total, bySubject };
}

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function TestRunner({ id, title, questions, durationMin }: Props) {
  const n = questions.length;
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(n).fill(null));
  const [marked, setMarked] = useState<boolean[]>(() => Array(n).fill(false));
  const [left, setLeft] = useState(durationMin * 60);
  const endAt = useRef(0);
  const finished = useRef(false);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const result = useMemo(() => (done ? evaluate(questions, answers) : null), [done, questions, answers]);

  function submit() {
    if (finished.current) return;
    finished.current = true;
    setDone(true);
    try {
      const r = evaluate(questions, answersRef.current);
      const key = "neet-history";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.unshift({
        id, title, date: new Date().toISOString(),
        marks: r.total.marks, max: r.total.max,
        correct: r.total.correct, wrong: r.total.wrong, skipped: r.total.skipped,
      });
      localStorage.setItem(key, JSON.stringify(prev.slice(0, 100)));
    } catch {
      /* storage unavailable: results still show on screen */
    }
  }

  useEffect(() => {
    if (!started || done) return;
    const t = setInterval(() => {
      const remaining = Math.ceil((endAt.current - Date.now()) / 1000);
      if (remaining <= 0) {
        setLeft(0);
        submit();
      } else {
        setLeft(remaining);
      }
    }, 500);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, done]);

  if (n === 0) return <p className="muted">No questions in this test yet.</p>;

  if (!started) {
    return (
      <div className="card">
        <h1>{title}</h1>
        <ul>
          <li>{n} questions · {durationMin} minutes</li>
          <li>+{MARKS_CORRECT} for a correct answer, {MARKS_WRONG} for a wrong answer, 0 if unanswered</li>
          <li>The test submits automatically when time runs out</li>
        </ul>
        <button
          className="btn primary"
          onClick={() => {
            endAt.current = Date.now() + durationMin * 60000;
            setStarted(true);
          }}
        >
          Start test
        </button>
      </div>
    );
  }

  if (done && result) {
    const { total, bySubject } = result;
    const attempted = total.correct + total.wrong;
    const accuracy = attempted ? Math.round((total.correct / attempted) * 100) : 0;
    return (
      <div>
        <div className="card">
          <h1>{title}: Result</h1>
          <p className="score">{total.marks} <span className="muted">/ {total.max}</span></p>
          <p className="muted">
            {total.correct} correct · {total.wrong} wrong · {total.skipped} skipped · accuracy {accuracy}%
          </p>
          <table className="tbl">
            <thead>
              <tr><th>Subject</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Marks</th></tr>
            </thead>
            <tbody>
              {SUBJECTS.filter((s) => bySubject[s]).map((s) => (
                <tr key={s}>
                  <td>{SUBJECT_NAMES[s]}</td>
                  <td>{bySubject[s].correct}</td>
                  <td>{bySubject[s].wrong}</td>
                  <td>{bySubject[s].skipped}</td>
                  <td>{bySubject[s].marks} / {bySubject[s].max}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p><Link href="/history">View past attempts</Link></p>
        </div>

        <h2>Review</h2>
        {questions.map((q, i) => {
          const a = answers[i];
          const status = a === null ? "Skipped" : a === q.answer ? "Correct" : "Wrong";
          return (
            <div className="card" key={q.id}>
              <p className="muted">Q{i + 1} · {SUBJECT_NAMES[q.subject]} · {status}</p>
              <p><strong>{q.q}</strong></p>
              {q.options.map((o, j) => {
                let cls = "option static";
                if (j === q.answer) cls += " correct";
                else if (j === a) cls += " wrong";
                return (
                  <div className={cls} key={j}>
                    <span className="lbl">{String.fromCharCode(65 + j)}.</span><span>{o}</span>
                  </div>
                );
              })}
              <div className="explain"><strong>Explanation:</strong> {q.explanation}</div>
            </div>
          );
        })}
      </div>
    );
  }

  const q = questions[idx];
  const answeredCount = answers.filter((a) => a !== null).length;

  return (
    <div className="runner">
      <div className="runner-main">
        <div className="bar">
          <span>Question {idx + 1} of {n} · {SUBJECT_NAMES[q.subject]}</span>
          <span className={"timer" + (left < 300 ? " low" : "")}>{fmt(left)}</span>
        </div>
        <div className="card">
          <p className="qtext">{q.q}</p>
          {q.options.map((o, j) => (
            <button
              key={j}
              className={"option" + (answers[idx] === j ? " picked" : "")}
              onClick={() => setAnswers((a) => a.map((v, k) => (k === idx ? j : v)))}
            >
              <span className="lbl">{String.fromCharCode(65 + j)}.</span><span>{o}</span>
            </button>
          ))}
        </div>
        <div className="row">
          <button className="btn" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>Previous</button>
          <button className="btn" onClick={() => setAnswers((a) => a.map((v, k) => (k === idx ? null : v)))}>Clear</button>
          <button className="btn" onClick={() => setMarked((m) => m.map((v, k) => (k === idx ? !v : v)))}>
            {marked[idx] ? "Unmark" : "Mark for review"}
          </button>
          <button className="btn primary" disabled={idx === n - 1} onClick={() => setIdx(idx + 1)}>Next</button>
        </div>
      </div>

      <aside className="card palette">
        <p className="muted">{answeredCount} of {n} answered</p>
        <div className="pgrid">
          {questions.map((_, i) => {
            let cls = "pbtn";
            if (answers[i] !== null) cls += " ans";
            if (marked[i]) cls += " mark";
            if (i === idx) cls += " cur";
            return <button key={i} className={cls} onClick={() => setIdx(i)}>{i + 1}</button>;
          })}
        </div>
        <button
          className="btn danger block"
          onClick={() => {
            if (confirm(`Submit now? You have answered ${answeredCount} of ${n} questions.`)) submit();
          }}
        >
          Submit test
        </button>
      </aside>
    </div>
  );
}
