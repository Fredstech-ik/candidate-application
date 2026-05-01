import { ApplicationFormData, ApiResponse } from "@/types/application";

export async function submitApplication(
  data: ApplicationFormData,
): Promise<ApiResponse> {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Something went wrong. Please try agin.");
  }
  return response.json();
}
