import { rateLimit } from "express-rate-limit";

const json = (message) => ({ success: false, message });

// Per-IP limits on top of the per-email OTP cooldown in otp.service.js.
export const sendOtpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: json("Too many code requests. Please try again later."),
});

export const verifyOtpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: json("Too many attempts. Please try again later."),
});
