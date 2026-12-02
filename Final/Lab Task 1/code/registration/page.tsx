import Link from "next/link";
import { MAX_CREDITS, MAX_SEATS, student } from "./data";

export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Welcome, {student.name}!</h1>

      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="mb-3 text-xl font-semibold">Student Information</h2>
        <p><strong>Student ID:</strong> {student.id}</p>
        <p><strong>Completed courses:</strong> {student.completed.join(", ")}</p>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="mb-3 text-xl font-semibold">Registration Rules</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>You can register for the same course only once.</li>
          <li>You must have passed every prerequisite before taking a course.</li>
          <li>You can take a course only if it has fewer than {MAX_SEATS} students.</li>
          <li>Your total registered credits must stay within {MAX_CREDITS}.</li>
        </ol>
      </section>

      <Link
        href="/registration/register"
        className="inline-block rounded-md bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700"
      >
        Start Registration
      </Link>
    </div>
  );
}