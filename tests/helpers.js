import jwt from "jsonwebtoken";
import Auth from "../models/auth.model.js";
import Profile from "../models/profile.model.js";
import EmailOTP from "../models/otp.model.js";
import { hashOTP } from "../utils/otp.js";
import colleges from "../shared/colleges.json" with { type: "json" };

export const VALID_COLLEGE = colleges[0].name;

export async function createUser({ email = "user@example.com", isActive = true, profile } = {}) {
  const user = await Auth.create({ email, isEmailVerified: true, isActive });
  if (profile) {
    await Profile.create({ userId: user._id, ...profile });
  }
  return user;
}

export function authCookie(user) {
  const token = jwt.sign(
    { userId: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
  return `token=${token}`;
}

export async function createOtp({ email, purpose = "SIGNUP", code = "123456", ...rest }) {
  return EmailOTP.create({
    email,
    purpose,
    otpHash: hashOTP(code),
    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    ...rest,
  });
}
