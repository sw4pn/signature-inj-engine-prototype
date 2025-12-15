import mongoose from "mongoose";
import config from "./config.js";

mongoose.set("strictQuery", false);
export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.DB_URL);
    if (conn) console.log("Connected to database!");
  } catch (err) {
    console.log("Error connecting to database", err);
  }
};

mongoose.connection.on("disconnected", () => {
  console.log("Disconnected from database!");
});
