export type FieldType = "signature" | "text" | "date" | "radio" | "image";

export interface BaseField {
  id: string;
  type: FieldType;
  page: number;
  xPercent: number;
  yPercent: number;
  widthPercent: number;
  heightPercent: number;
}

export interface SignatureField extends BaseField {
  type: "signature";
  signatureDataUrl?: string;
}

export interface TextField extends BaseField {
  type: "text" | "date";
  value?: string;
}

export interface RadioField extends BaseField {
  type: "radio";
  value?: "checked" | "unchecked";
}

export interface ImageField extends BaseField {
  type: "image";
  imageDataUrl?: string;
}

export type PdfField = SignatureField | TextField | RadioField | ImageField;
