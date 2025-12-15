import { PDFPage, PDFFont } from "pdf-lib";
import { TextField } from "../../types/pdfFields.js";

export function drawTextField(
  page: PDFPage,
  field: TextField,
  font: PDFFont,
  x: number,
  y: number,
  boxHeight: number
) {
  page.drawText(field.value || "", {
    x: x + 4,
    y: y + boxHeight / 2 - 6,
    size: 10,
    font,
  });
}
