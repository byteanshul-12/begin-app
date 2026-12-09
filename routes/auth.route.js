import { Router } from "express";
import {
  requestOTP,
  verifyOTPAndLogin,
  handleGetUserSignIn,
  handleGetLogin,
  getCurrentUser,
  logout,
} from "../controllers/auth.controller.js";
import { sendOtpLimiter, verifyOtpLimiter } from "../middlewares/rateLimit.middleware.js";

const router = Router();

// Page routes
router.get("/signup", handleGetUserSignIn);
router.get("/signin", handleGetLogin);
router.get("/login", handleGetLogin);

// API routes
router.get("/me", getCurrentUser);
router.post("/send-otp", sendOtpLimiter, requestOTP);
router.post("/verify-otp", verifyOtpLimiter, verifyOTPAndLogin);
// POST only, so other sites cannot log users out with a plain link.
router.post("/logout", logout);

export default router;
