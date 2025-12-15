export type FieldType = "text" | "signature" | "image" | "date" | "radio";

export interface NormalizedField {
  id: string;
  type: FieldType;
  page: number;

  // Normalized coordinates (0–1)
  xPercent: number;
  yPercent: number;
  widthPercent: number;
  heightPercent: number;

  value?: string;
}

export interface NormalizedField {
  id: string;
  type: FieldType;
  page: number;

  // Normalized coordinates (0–1)
  xPercent: number;
  yPercent: number;
  widthPercent: number;
  heightPercent: number;

  value?: string;
  signatureDataUrl?: string;
  imageDataUrl?: string;
}
