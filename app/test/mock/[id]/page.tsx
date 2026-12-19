import Link from "next/link";
import { notFound } from "next/navigation";
import TestRunner from "@/components/TestRunner";
import { mocks, mockQuestions } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return mocks.map((m) => ({ id: m.id }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const m = mocks.find((x) => x.id === params.id);
  return m ? { title: m.title } : {};
}

export default function MockPage({ params }: { params: { id: string } }) {
  const mock = mocks.find((m) => m.id === params.id);
  if (!mock) notFound();
  return (
    <>
      <p className="crumbs"><Link href="/mock-tests">Mock tests</Link></p>
      <TestRunner
        id={`mock:${mock.id}`}
        title={mock.title}
        questions={mockQuestions(mock)}
        durationMin={mock.durationMin}
      />
    </>
  );
}
