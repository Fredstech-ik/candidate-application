import ApplicationForm from "@/components/form/ApplicationForm";

export default function ApplyPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#000080] p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-md space-y-4">
        <div className="text-center">
            <h1 className="text-xl font-semibold">Candidates Application</h1>
            <p className="text-sm text-gray-600">
                Fill in your details to apply for position.
            </p>
        </div>

        <ApplicationForm />
      </div>
    </main>
  );
}
