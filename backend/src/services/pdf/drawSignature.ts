import { PDFDocument, PDFPage } from "pdf-lib";
import { SignatureField } from "../../types/pdfFields.js";

export async function drawSignature(
  pdfDoc: PDFDocument,
  page: PDFPage,
  field: SignatureField,
  x: number,
  y: number,
  boxWidth: number,
  boxHeight: number
) {
  const base64 = field.signatureDataUrl;
  if (!base64) return;

  const isPng = base64.startsWith("data:image/png");
  const imgBytes = Buffer.from(base64.split(",")[1], "base64");

  const img = isPng
    ? await pdfDoc.embedPng(imgBytes)
    : await pdfDoc.embedJpg(imgBytes);

  const dims = img.scale(1);
  const imgAspect = dims.width / dims.height;
  const boxAspect = boxWidth / boxHeight;

  let drawWidth, drawHeight;

  if (imgAspect > boxAspect) {
    drawWidth = boxWidth;
    drawHeight = boxWidth / imgAspect;
  } else {
    drawHeight = boxHeight;
    drawWidth = boxHeight * imgAspect;
  }

  page.drawImage(img, {
    x: x + (boxWidth - drawWidth) / 2,
    y: y + (boxHeight - drawHeight) / 2,
    width: drawWidth,
    height: drawHeight,
  });
}
