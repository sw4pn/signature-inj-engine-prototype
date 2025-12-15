import type { NormalizedField } from "../types";

export default function FieldRenderer({
  field,
  onValueChange,
}: {
  field: NormalizedField;
  onValueChange: (value: string) => void;
}) {
  switch (field.type) {
    case "text":
      return (
        <input
          value={field.value ?? ""}
          onChange={(e) => onValueChange(e.target.value)}
          placeholder="Text"
          className="w-full h-full px-1 text-xs bg-white border border-slate-300 rounded"
        />
      );

    case "date":
      return (
        <input
          type="date"
          value={field.value ?? ""}
          onChange={(e) => onValueChange(e.target.value)}
          className="w-full h-full text-xs bg-white border border-slate-300 rounded"
        />
      );

    case "radio":
      return (
        <div className="flex items-center justify-center w-full h-full">
          <input
            type="radio"
            checked={field.value === "checked"}
            onChange={() =>
              onValueChange(field.value === "checked" ? "" : "checked")
            }
          />
        </div>
      );

    case "signature":
      return field.signatureDataUrl ? (
        <img
          src={field.signatureDataUrl}
          className="w-full h-full object-contain"
          alt="Signature"
        />
      ) : (
        <div className="flex items-center justify-center h-full text-xs italic text-slate-500">
          Click to sign
        </div>
      );

    case "image":
      return (
        <div className="flex items-center justify-center h-full text-xs text-slate-500">
          Image
        </div>
      );

    default:
      return null;
  }
}
