import { notFound } from "next/navigation";
import { initialCourses, MAX_SEATS, student } from "../../data";

type CourseDetailProps = {
  params: Promise<{ code: string }>;
};

export function generateStaticParams() {
  return initialCourses.map((course) => ({
    code: course.code.replace(" ", "-"),
  }));
}

export default async function CourseDetailPage({ params }: CourseDetailProps) {
  const { code } = await params;
  const course = initialCourses.find(
    (item) => item.code.replace(" ", "-") === code
  );

  if (!course) {
    notFound();
  }

  const missingPrerequisites = course.prereq.filter(
    (prerequisite) => !student.completed.includes(prerequisite)
  );

  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-bold">Course Detail</h1>

      <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-semibold">{course.name}</h2>

        <p><strong>Code:</strong> {course.code}</p>
        <p><strong>Credits:</strong> {course.credits}</p>
        <p><strong>Prerequisite:</strong> {course.prereq.join(", ") || "None"}</p>
        <p><strong>Seats:</strong> {course.enrolled}/{MAX_SEATS}</p>

        <p>
          <strong>Eligibility:</strong>{" "}
          {missingPrerequisites.length > 0 ? (
            <span className="font-semibold text-red-700">
              Not eligible: missing {missingPrerequisites.join(", ")}
            </span>
          ) : (
            <span className="font-semibold text-green-700">Eligible</span>
          )}
        </p>
      </div>
    </section>
  );
}