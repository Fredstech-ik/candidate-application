interface Props {
  loading: boolean;
}

export default function SubmitButton({ loading }: Props) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:opacity-50"
    >
      {loading ? "Submitting..." : "Submit Application"}
    </button>
  );
}
