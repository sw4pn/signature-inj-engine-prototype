import type { NormalizedField } from "../types";
import { API_BASE } from "../utils/constants";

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
