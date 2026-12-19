"use client";

import { useEffect, useState } from "react";

type Attempt = {
  id: string; title: string; date: string;
  marks: number; max: number; correct: number; wrong: number; skipped: number;
};

export default function History() {
  const [items, setItems] = useState<Attempt[] | null>(null);

  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem("neet-history") || "[]"));
    } catch {
      setItems([]);
    }
  }, []);

  return (
    <>
      <h1>My attempts</h1>
      <p className="muted">Stored in this browser only.</p>
      {items === null ? null : items.length === 0 ? (
        <p>No attempts yet.</p>
      ) : (
        <div className="card">
          <table className="tbl">
            <thead>
              <tr><th>Test</th><th>Date</th><th>Score</th><th>C / W / S</th></tr>
            </thead>
            <tbody>
              {items.map((a, i) => (
                <tr key={i}>
                  <td>{a.title}</td>
                  <td>{new Date(a.date).toLocaleString()}</td>
                  <td>{a.marks} / {a.max}</td>
                  <td>{a.correct} / {a.wrong} / {a.skipped}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
