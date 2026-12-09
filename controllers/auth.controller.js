import jwt from "jsonwebtoken";
import Auth from "../models/auth.model.js";
import Profile from "../models/profile.model.js";
import EmailOTP from "../models/otp.model.js";
import sendVerificationOTP from "../services/otp.service.js";
import { verifyOTP } from "../utils/otp.js";
import { HttpError } from "../utils/httpError.js";
import { env } from "../config/env.js";

const OTP_PURPOSES = ["SIGNUP", "LOGIN"];
const MAX_OTP_ATTEMPTS = 5;

const cookieOptions = {
  httpOnly: true,
  secure: env.isProduction,
  sameSite: "lax",
};

function normalizeOtpRequest(body) {
  const { email, purpose } = body ?? {};
  if (typeof email !== "string" || typeof purpose !== "string" || !email || !purpose) {
    throw new HttpError(400, "Email and purpose are required.");
  }
  const normalizedPurpose = purpose.toUpperCase();
  if (!OTP_PURPOSES.includes(normalizedPurpose)) {
    throw new HttpError(400, "Invalid purpose.");
  }
  return { email: email.toLowerCase().trim(), purpose: normalizedPurpose };
}

// ─── GET /auth/signup ─────────────────────────────────────────────────────────
export function handleGetUserSignIn(req, res) {
  return res.render("signup", { user: res.locals.user });
}

// ─── GET /auth/login ──────────────────────────────────────────────────────────
export function handleGetLogin(req, res) {
  return res.render("login", { user: res.locals.user });
}

// ─── POST /api/auth/send-otp ──────────────────────────────────────────────────
export const requestOTP = async (req, res) => {
  const { email, purpose } = normalizeOtpRequest(req.body);

  const user = await Auth.findOne({ email });

  if (purpose === "SIGNUP" && user?.isEmailVerified) {
    throw new HttpError(409, "Account already exists. Please login.");
  }
  if (purpose === "LOGIN" && !user) {
    throw new HttpError(404, "Account not found. Please signup.");
  }
  if (user && !user.isActive) {
    throw new HttpError(403, "Account is inactive.");
  }

  const result = await sendVerificationOTP(email, purpose);
  return res.status(200).json({ success: true, message: result.message });
};

// ─── POST /api/auth/verify-otp ────────────────────────────────────────────────
export const verifyOTPAndLogin = async (req, res) => {
  const { email, purpose } = normalizeOtpRequest(req.body);
  const otp = typeof req.body.otp === "string" ? req.body.otp.trim() : "";
  if (!otp) {
    throw new HttpError(400, "Email, OTP and purpose are required.");
  }

  // Atomically reserve one attempt. Concurrent requests each consume an
  // attempt, so parallel guessing cannot exceed MAX_OTP_ATTEMPTS.
  const otpRecord = await EmailOTP.findOneAndUpdate(
    {
      email,
      purpose,
      isUsed: false,
      expiresAt: { $gt: new Date() },
      attempts: { $lt: MAX_OTP_ATTEMPTS },
    },
    { $inc: { attempts: 1 } },
    { returnDocument: "after" }
  );

  if (!otpRecord) {
    const exhausted = await EmailOTP.exists({
      email,
      purpose,
      isUsed: false,
      expiresAt: { $gt: new Date() },
      attempts: { $gte: MAX_OTP_ATTEMPTS },
    });
    if (exhausted) {
      await EmailOTP.deleteMany({ email, purpose });
      throw new HttpError(429, "Too many failed attempts. Please request a new OTP.");
    }
    throw new HttpError(400, "OTP expired or not found. Please request a new one.");
  }

  if (!verifyOTP(otp, otpRecord.otpHash)) {
    throw new HttpError(400, "Invalid OTP. Please try again.");
  }

  // Atomically mark as used; only one concurrent request can win this.
  const consumed = await EmailOTP.findOneAndUpdate(
    { _id: otpRecord._id, isUsed: false },
    { isUsed: true, verifiedAt: new Date() }
  );
  if (!consumed) {
    throw new HttpError(400, "OTP already used. Please request a new one.");
  }

  let user;
  if (purpose === "SIGNUP") {
    user = await Auth.findOneAndUpdate(
      { email },
      { email, isEmailVerified: true, emailVerifiedAt: new Date() },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
    );
  } else {
    user = await Auth.findOne({ email });
    if (!user) {
      throw new HttpError(404, "Account not found.");
    }
  }

  if (!user.isActive) {
    throw new HttpError(403, "Account is inactive.");
  }

  const token = jwt.sign(
    { userId: user._id, email: user.email, role: user.role },
    env.jwtSecret,
    { expiresIn: `${env.sessionDays}d` }
  );

  res.cookie("token", token, { ...cookieOptions, maxAge: env.sessionMaxAgeMs });

  const profile = await Profile.findOne({ userId: user._id });
  const isOnboarded = profile?.isOnboarded || false;

  return res.status(200).json({
    success: true,
    message: "Verified successfully!",
    isOnboarded,
    nextStep: isOnboarded ? "/" : "/onboarding/role",
  });
};

// ─── GET /api/auth/me ─────────────────────────────────────────────────────────
// Relies on attachUser, which already loaded the account and profile.
export const getCurrentUser = (req, res) => {
  const current = res.locals.user;
  if (!current) {
    res.clearCookie("token", cookieOptions);
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const { account: user, profile, isOnboarded } = current;
  const resolvedSkills = profile?.skills?.length
    ? profile.skills
    : profile?.joinerDetails?.skills || [];

  return res.status(200).json({
    success: true,
    user: {
      id: user._id,
      email: user.email,
      role: user.role,
      isEmailVerified: user.isEmailVerified,
      profileImageUrl: user.profileImageUrl,
      isOnboarded,
      profile: profile
        ? {
            fullName: profile.fullName || "",
            college: profile.college || "",
            city: profile.city || "",
            course: profile.course || "",
            year: profile.year || "",
            bio: profile.bio || "",
            avatarUrl: profile.avatarUrl || "/images/default.svg",
            role: profile.role || null,
            skills: resolvedSkills,
            hoursPerWeek: profile.hoursPerWeek ?? null,
            currentGoal: profile.currentGoal || "",
            pastWork: profile.pastWork || [],
            companion: profile.companion ?? null,
            companionPromptSeen: Boolean(profile.companionPromptSeen),
            founderDetails: profile.founderDetails || { startupName: "", stage: "" },
            joinerDetails: profile.joinerDetails || { skills: [] },
          }
        : null,
    },
  });
};

// ─── POST /api/auth/logout ────────────────────────────────────────────────────
export const logout = (req, res) => {
  res.clearCookie("token", cookieOptions);
  return res.redirect("/");
};
