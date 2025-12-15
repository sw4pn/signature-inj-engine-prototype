import { PDFPage, rgb } from "pdf-lib";
import { RadioField } from "../../types/pdfFields.js";

export function drawRadioField(
  page: PDFPage,
  field: RadioField,
  x: number,
  y: number,
  boxWidth: number,
  boxHeight: number
) {
  const cx = x + boxWidth / 2;
  const cy = y + boxHeight / 2;

  page.drawCircle({
    x: cx,
    y: cy,
    size: 6,
    borderColor: rgb(0, 0, 0),
    borderWidth: 1,
  });

  if (field.value === "checked") {
    page.drawCircle({
      x: cx,
      y: cy,
      size: 3,
      color: rgb(0, 0, 0),
    });
  }
}
