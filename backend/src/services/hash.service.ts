import crypto from "crypto";

export function sha256(buffer: any) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}
