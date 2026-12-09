import jwt from "jsonwebtoken";
import Auth from "../models/auth.model.js";
import Profile from "../models/profile.model.js";
import { env } from "../config/env.js";

// Soft auth: sets req.user / res.locals.user when the JWT is valid and the
// account is still active. Never blocks the request.
export const attachUser = async (req, res, next) => {
  res.locals.user = null;
  const token = req.cookies?.token;
  if (!token) return next();

  let decoded;
  try {
    decoded = jwt.verify(token, env.jwtSecret);
  } catch {
    return next();
  }

  const [account, profile] = await Promise.all([
    Auth.findById(decoded.userId),
    Profile.findOne({ userId: decoded.userId }),
  ]);

  if (!account || !account.isActive) return next();

  req.user = decoded;
  res.locals.user = {
    ...decoded,
    account,
    profile: profile || null,
    isOnboarded: profile?.isOnboarded || false,
  };
  next();
};

// Hard guard — user must be authenticated
export const requireAuth = (req, res, next) => {
  if (!req.user) {
    return res.redirect("/auth/login");
  }
  next();
};

// Onboarding guard — redirect un-onboarded users to setup screens
export const requireOnboarded = (req, res, next) => {
  if (req.user && res.locals.user && !res.locals.user.isOnboarded) {
    return res.redirect("/onboarding/role");
  }
  next();
};
