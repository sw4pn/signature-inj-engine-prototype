## The Problem:

Web browsers (Frontend) and PDF Files (Backend) speak different languages.

- Browsers use CSS Pixels relative to the Top-Left.
- PDFs use Points (72 DPI) relative to the Bottom-Left.
- Screens vary in size (Mobile vs. Desktop), but the PDF is static.

### Your Mission:

`Build a prototype "Signature Injection Engine" that bridges this gap flawlessly.`

### TODOS

- PDF Viewer: Render a sample PDF (use any standard A4 PDF).
- Drag & Drop: Allow the user to drag the given fields onto the PDF.
  - Text Box, Signature field, image box, Date selector and Radio should be there for the user to drag & drop.
- Resize: Allow the user to resize this box.
- The "Responsiveness" Constraint:
  If I place a box on the PDF while on a large Desktop screen, and then switch to "Mobile View" (Chrome DevTools), the box must stay visually anchored to the correct paragraph on the PDF.
- The user should be able to sign this document in a viewer and use the dropped fields.
