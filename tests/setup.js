import mongoose from "mongoose";
import { afterAll, afterEach, beforeAll } from "vitest";

// Must be set before config/env.js is imported by the app.
process.env.NODE_ENV = "test";
process.env.MONGO_URI =
  process.env.MONGO_URI_TEST || "mongodb://127.0.0.1:27017/begin_test";
process.env.JWT_SECRET = "test-jwt-secret";
process.env.OTP_SECRET = "test-otp-secret";
process.env.RESEND_API_KEY = "re_test";
process.env.EMAIL_FROM = "Begin <test@example.com>";

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  // Guard: never wipe a database that isn't clearly a test one.
  if (!mongoose.connection.name.endsWith("_test")) {
    throw new Error(
      `Refusing to run tests against "${mongoose.connection.name}". Use a database ending in _test.`
    );
  }
});

afterEach(async () => {
  const collections = await mongoose.connection.db.collections();
  await Promise.all(collections.map((c) => c.deleteMany({})));
});

afterAll(async () => {
  await mongoose.disconnect();
});
