import mongoose from "mongoose";

const AuditTrailSchema = new mongoose.Schema(
  {
    pdfId: String,
    originalHash: String,
    signedHash: String,
    signedPdfPath: String,
  },
  { timestamps: true }
);

export const AuditTrail = mongoose.model("AuditTrail", AuditTrailSchema);
