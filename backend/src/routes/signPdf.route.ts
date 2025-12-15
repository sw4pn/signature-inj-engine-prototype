import { Router } from "express";
import { getSignedPdfUrl } from "../controllers/signPdf.controller.js";

const router = Router();

router.post("/sign-pdf", getSignedPdfUrl);

export default router;
