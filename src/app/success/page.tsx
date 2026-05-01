"use client";

import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="flex min-h-screen items-center bg-[#000080] justify-center">
      <div className="rounded-xl bg-white border border-blue p-6 text-center shadow-sm">
        <h1 className="text-xl font-semibold text-green-600">
          Application Submitted 🎉
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          We&apos;ve received your application successfully.
        </p>

        <Link
          href="/apply"
          className="mt-6 block w-full rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
        >
          Back to Application Form
        </Link>
      </div>
    </main>
  );
}
