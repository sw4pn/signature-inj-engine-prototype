import type { NormalizedField } from "../types";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function signPdf(payload: {
  pdfId: string;
  fields: NormalizedField[];
}) {
  const res = await fetch(`${API_BASE}/sign-pdf`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Failed to sign PDF");
  }

  return res.json();
}
