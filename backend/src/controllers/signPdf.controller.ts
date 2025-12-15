import { Request, Response } from "express";
import { signPdf } from "../services/pdf/pdf.service.js";
import sendResponse from "../utils/sendResponse.js";
import { AuditTrail } from "../models/AuditTrail.model.js";
import config from "../config/config.js";

export async function getSignedPdfUrl(req: Request, res: Response) {
  const { pdfId, fields } = req.body;

  if (!pdfId || !Array.isArray(fields)) {
    return res.status(400).json({ error: "Invalid payload data" });
  }

  const originalPdfPath = `uploads/original/${pdfId}.pdf`;

  const { signedPdfPath, originalHash, signedHash } = await signPdf({
    originalPdfPath,
    fields,
  });

  await AuditTrail.create({
    pdfId,
    originalHash,
    signedHash,
    signedPdfPath: signedPdfPath,
  });

  const baseUrl = `${config.URL}:${config.PORT}/signed/${signedPdfPath
    .split("/")
    .pop()}`;

  sendResponse(req, res, 200, true, "PDF signed successfully", {
    signedPdfUrl: baseUrl,
  });
}
