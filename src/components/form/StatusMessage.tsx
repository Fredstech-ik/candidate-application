interface Props {
  type: "error" | "success";
  message: string;
}

export default function StatusMessage({ type, message }: Props) {
  const styles =
    type === "error"
      ? "bg-red-100 text-red-600"
      : "bg-green-100 text-green-600";

  return <div className={`rounded-lg p-2 text-sm ${styles}`}>{message}</div>;
}
