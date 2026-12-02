import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <section>
      <h1 className="mb-5 text-3xl font-bold">Offered Courses</h1>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Course Name</th>
              <th className="px-4 py-3">Credits</th>
              <th className="px-4 py-3">Prerequisite</th>
              <th className="px-4 py-3">Seats</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {initialCourses.map((course) => {
              const seatsLeft = MAX_SEATS - course.enrolled;

              return (
                <tr key={course.code} className="border-t border-slate-200">
                  <td className="whitespace-nowrap px-4 py-3">
                    <Link
                      href={`/registration/courses/${course.code.replace(" ", "-")}`}
                      className="font-semibold text-blue-700 underline"
                    >
                      {course.code}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{course.name}</td>
                  <td className="px-4 py-3">{course.credits}</td>
                  <td className="px-4 py-3">
                    {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
                  </td>
                  <td className="px-4 py-3">{course.enrolled}/{MAX_SEATS}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {seatsLeft === 0 ? (
                      <span className="font-bold text-red-700">FULL</span>
                    ) : (
                      `${seatsLeft} ${seatsLeft === 1 ? "seat" : "seats"} left`
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}