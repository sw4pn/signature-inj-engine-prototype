import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import fs from "fs";
import path from "path";
import { normalizedToPdf } from "../../utils/coordinates.js";
import { sha256 } from "../hash.service.js";
import { PdfField } from "../../types/pdfFields.js";
import { drawSignature } from "./drawSignature.js";
import { drawTextField } from "./drawText.js";
import { drawRadioField } from "./drawRadio.js";

export async function signPdf({
  originalPdfPath,
  fields,
}: {
  originalPdfPath: string;
  fields: PdfField[];
}) {
  if (!fs.existsSync(originalPdfPath)) {
    throw new Error(`PDF not found: ${originalPdfPath}`);
  }

  const originalBytes = fs.readFileSync(originalPdfPath);
  const originalHash = sha256(originalBytes);

  const pdfDoc = await PDFDocument.load(originalBytes);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  for (const field of fields) {
    const page = pdfDoc.getPage(field.page - 1);
    const { width, height } = page.getSize();
    const { x, y, boxWidth, boxHeight } = normalizedToPdf(field, width, height);

    switch (field.type) {
      case "signature":
        await drawSignature(pdfDoc, page, field, x, y, boxWidth, boxHeight);
        break;

      case "text":
      case "date":
        drawTextField(page, field, font, x, y, boxHeight);
        break;

      case "radio":
        drawRadioField(page, field, x, y, boxWidth, boxHeight);
        break;

      case "image":
        // drawImage
        break;
    }
  }

  const signedBytes = await pdfDoc.save();
  const signedHash = sha256(signedBytes);

  fs.mkdirSync("uploads/signed", { recursive: true });

  const signedPath = path.join("uploads/signed", `signed-${Date.now()}.pdf`);
  fs.writeFileSync(signedPath, signedBytes);

  return {
    signedPdfPath: signedPath,
    originalHash,
    signedHash,
  };
}
