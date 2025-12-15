# BoloSign – Signature Injection Prototype

## Architecture

- frontend/: React + Vite + Tailwind (PDF Editor)
- backend/: Node + Express + pdf-lib (Burn-in Engine)

## Key Concepts

- Normalized coordinates (0–1)
- Browser (top-left) → PDF (bottom-left)
- Aspect-ratio-safe signature embedding
- SHA-256 audit trail

## Live Demo

- Frontend: https://signpdf-prototype.netlify.app
- Backend: https://signature-inj-engine-prototype.onrender.com/

## How to Run Locally

### Frontend

cd frontend
npm install
npm run dev

### Backend

cd backend
npm install
npm run dev

## Deployment

Frontend:

- Hosted on Netlify
- Tech: React + Vite + Tailwind

Backend:

- Hosted on Render
- Tech: Express + pdf-lib + MongoDB

Signed PDFs are served via the backend at `/signed/*`.
