import Link from "next/link";
import { mocks, mockQuestions } from "@/lib/content";

export const metadata = {
  title: "NEET full-length mock tests",
  description: "Timed full-length NEET mock tests with +4/-1 marking and detailed review.",
};

export default function MockTests() {
  return (
    <>
      <h1>Full-length mock tests</h1>
      {mocks.map((m) => (
        <div className="card" key={m.id}>
          <h3 style={{ marginTop: 0 }}>{m.title}</h3>
          <p className="muted">{m.description}</p>
          <p className="muted small">{mockQuestions(m).length} questions · {m.durationMin} minutes</p>
          <Link className="btn primary" href={`/test/mock/${m.id}`}>Start</Link>
        </div>
      ))}
    </>
  );
}
