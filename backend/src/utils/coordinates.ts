/**
 * Convert normalized frontend coordinates to PDF points
 * Browser: top-left
 * PDF: bottom-left
 */
export function normalizedToPdf(
  normalized: {
    xPercent: number;
    yPercent: number;
    widthPercent: number;
    heightPercent: number;
  },
  pageWidth: number,
  pageHeight: number
) {
  const boxWidth = normalized.widthPercent * pageWidth;
  const boxHeight = normalized.heightPercent * pageHeight;

  const x = normalized.xPercent * pageWidth;

  // Y-axis flip
  const y = pageHeight - normalized.yPercent * pageHeight - boxHeight;

  return { x, y, boxWidth, boxHeight };
}
