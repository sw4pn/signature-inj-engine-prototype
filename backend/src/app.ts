import express from "express";
import cors from "cors";
import signPdfRoute from "./routes/signPdf.route.js";

const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: "10mb" }));

// Routes
app.get("/", (_, res) => {
  res.send("Hello World!");
});
app.use("/signed", express.static("uploads/signed"));
app.use(signPdfRoute);

export default app;
