const REQUIRED = ["MONGO_URI", "JWT_SECRET", "OTP_SECRET", "RESEND_API_KEY", "EMAIL_FROM"];

const missing = REQUIRED.filter((key) => !process.env[key]);
if (missing.length) {
  console.error(`Missing required environment variables: ${missing.join(", ")}`);
  process.exit(1);
}

// Session length in whole days; drives both the JWT expiry and cookie maxAge.
// Accepts SESSION_DAYS=7 or the older JWT_EXPIRES_IN=7d.
const SESSION_DAYS =
  Number(process.env.SESSION_DAYS) ||
  Number(process.env.JWT_EXPIRES_IN?.match(/^(\d+)d$/)?.[1]) ||
  7;

export const env = {
  port: Number(process.env.PORT) || 8000,
  isProduction: process.env.NODE_ENV === "production",
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  sessionDays: SESSION_DAYS,
  sessionMaxAgeMs: SESSION_DAYS * 24 * 60 * 60 * 1000,
};
