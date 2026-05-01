"use client";

import { useState } from "react";
import { submitApplication } from "@/lib/api";
import { ApplicationFormData } from "@/types/application";
import FormInput from "./FormInput";
import FormTextarea from "./FormTextarea";
import { useRouter } from "next/navigation";
import StatusMessage from "./StatusMessage";
import SubmitButton from "./SubmitButton";

const initialState: ApplicationFormData = {
  name: "",
  email: "",
  role: "",
  coverLetter: "",
};

export default function ApplicationForm() {
  const [form, setForm] = useState<ApplicationFormData>(initialState);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const router = useRouter();

  const isEmpty = !form.name && !form.email && !form.role && !form.coverLetter;

  const handelChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await submitApplication(form);
      setForm(initialState);
      router.push("/success");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unexpected error occurred",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white max-w-md space-y-4 rounded-xl border border-blue-600 p-6 shadow-sm">
      <h1 className="text-xl font-semibold">Apply for Position</h1>

      {error && <StatusMessage type="error" message={error} />}

      {isEmpty && (
        <p className="text-sm text-gray-500">
          Please fill out the form to apply.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          label="Full Name"
          name="name"
          value={form.name}
          onChange={handelChange}
          required
        />

        <FormInput
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handelChange}
          required
        />

        <FormInput
          label="role"
          name="role"
          value={form.role}
          onChange={handelChange}
        />

        <FormTextarea
          label="Cover Letter"
          name="coverLetter"
          value={form.coverLetter}
          onChange={handelChange}
          rows={4}
        />

        <SubmitButton loading={loading} />
      </form>
    </div>
  );
}
