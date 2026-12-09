import "dotenv/config";
import { env } from "./config/env.js";
import connectDB from "./database/connection.js";
import { createApp } from "./app.js";

await connectDB();

createApp().listen(env.port, () => {
  console.log(`Server started at http://localhost:${env.port}`);
});
