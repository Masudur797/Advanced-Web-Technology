"use client";

import { useState } from "react";
import {
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  student,
  type Course,
} from "../data";

type Message = {
  text: string;
  kind: "success" | "error";
};

function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (course: Course) => void;
}) {
  const seatsLeft = MAX_SEATS - course.enrolled;

  return (
    <tr className="border-t border-slate-200">
      <td className="whitespace-nowrap p-2 font-semibold">{course.code}</td>
      <td className="p-2">{course.name}</td>
      <td className="p-2">{course.credits}</td>
      <td className="p-2">{course.prereq.join(", ") || "None"}</td>
      <td className="whitespace-nowrap p-2">
        {course.enrolled}/{MAX_SEATS}
        <div className={seatsLeft === 0 ? "font-bold text-red-700" : "text-slate-600"}>
          {seatsLeft === 0 ? "FULL" : `${seatsLeft} ${seatsLeft === 1 ? "seat" : "seats"} left`}
        </div>
      </td>
      <td className="p-2">
        <button
          type="button"
          onClick={() => onTake(course)}
          className="rounded bg-slate-900 px-3 py-1 text-white hover:bg-slate-700"
        >
          Take
        </button>
      </td>
    </tr>
  );
}

function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="text-lg font-semibold">Registered Courses</h2>
      <p className="my-2 font-bold">Total credits: {totalCredits} / {MAX_CREDITS}</p>

      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <ul className="divide-y divide-slate-200">
          {registered.map((course) => (
            <li key={course.code} className="flex items-center justify-between gap-2 py-2">
              <div>
                <strong>{course.code}</strong>
                <p className="text-sm">{course.name} ({course.credits} cr)</p>
              </div>
              <button
                type="button"
                onClick={() => onDrop(course.code)}
                className="rounded border border-red-300 px-2 py-1 text-sm text-red-700"
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, course) => sum + course.credits, 0);

  function handleTake(course: Course) {
    const code = course.code;

    // 1. Duplicate
    if (registered.some((item) => item.code === code)) {
      setMessage({ kind: "error", text: `You have already taken ${code}.` });
      return;
    }

    // 2. Prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({ kind: "error", text: `Cannot take ${code}. Prerequisite not completed: ${missing}.` });
      return;
    }

    // 3. Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ kind: "error", text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).` });
      return;
    }

    // 4. Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({ kind: "error", text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).` });
      return;
    }

    setRegistered((previous) => [...previous, course]);
    setCourses((previous) =>
      previous.map((item) =>
        item.code === code ? { ...item, enrolled: item.enrolled + 1 } : item
      )
    );
    setMessage({ kind: "success", text: `${code} registered successfully.` });
  }

  function handleDrop(code: string) {
    setRegistered((previous) => previous.filter((item) => item.code !== code));
    setCourses((previous) =>
      previous.map((item) =>
        item.code === code ? { ...item, enrolled: item.enrolled - 1 } : item
      )
    );
    setMessage({ kind: "success", text: `${code} dropped successfully.` });
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Course Registration</h1>

      <section className="rounded-lg border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-semibold">{student.name}</h2>
        <p><strong>Student ID:</strong> {student.id}</p>
        <p><strong>Completed courses:</strong> {student.completed.join(", ")}</p>
      </section>

      <div className="grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
        <section className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <h2 className="p-3 text-lg font-semibold">Offered Courses</h2>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-2">Code</th>
                <th className="p-2">Course Name</th>
                <th className="p-2">Credits</th>
                <th className="p-2">Prerequisite</th>
                <th className="p-2">Seats</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <CourseRow key={course.code} course={course} onTake={handleTake} />
              ))}
            </tbody>
          </table>
        </section>

        <div className="space-y-3">
          <div role="status" aria-live="polite">
            {message && (
              <p className={`rounded-lg p-3 font-semibold ${
                message.kind === "success"
                  ? "bg-green-50 text-green-800"
                  : "bg-red-50 text-red-800"
              }`}>
                {message.text}
              </p>
            )}
          </div>
          <RegisteredList
            registered={registered}
            totalCredits={totalCredits}
            onDrop={handleDrop}
          />
        </div>
      </div>
    </div>
  );
}