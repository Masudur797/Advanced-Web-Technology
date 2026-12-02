import Link from "next/link";
import type { ReactNode } from "react";

export default function RegistrationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <p className="text-xl font-bold">
            AIUB Course Registration System
          </p>

          <nav aria-label="Registration" className="mt-3 flex flex-wrap gap-5">
            <Link href="/registration" className="hover:underline">
              Home
            </Link>
            <Link href="/registration/courses" className="hover:underline">
              Courses
            </Link>
            <Link href="/registration/courses/CSC-2211" className="hover:underline">
              Course Detail
            </Link>
            <Link href="/registration/register" className="hover:underline">
              Register
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
}