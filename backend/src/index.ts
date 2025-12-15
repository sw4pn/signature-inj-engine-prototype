import app from "./app.js";
import config from "./config/config.js";
import { connectDB } from "./config/db.js";

connectDB();

app.listen(config.PORT, () => {
  console.log(`🚀 Server is running at ${config.URL}:${config.PORT}`);
});
