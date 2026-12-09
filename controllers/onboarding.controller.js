import Profile, { COMPANION_IDS } from "../models/profile.model.js";
import { HttpError } from "../utils/httpError.js";
import colleges from "../shared/colleges.json" with { type: "json" };

const ALLOWED_COLLEGES = new Map(colleges.map((c) => [c.name, c.city]));
const ALLOWED_STAGES = ["Idea", "Building", "Launched", "Users"];
const ALLOWED_ROLES = ["FOUNDER", "JOINER", "BOTH"];

// Optional free-text fields: body key -> [profile path, max length, label]
const TEXT_FIELDS = {
  city: ["city", 80, "City"],
  course: ["course", 100, "Course"],
  year: ["year", 40, "Year"],
  bio: ["bio", 300, "Bio"],
  currentGoal: ["currentGoal", 140, "Current goal"],
  startupName: ["founderDetails.startupName", 100, "Startup name"],
};

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function parseSkills(skills) {
  const rawSkills = Array.isArray(skills)
    ? skills
    : typeof skills === "string"
      ? skills.split(",")
      : null;
  if (!rawSkills) {
    throw new HttpError(400, "Skills must be an array or comma-separated list.");
  }

  const cleanSkills = [
    ...new Set(
      rawSkills.map((s) => (typeof s === "string" ? s.trim() : "")).filter(Boolean)
    ),
  ];
  if (cleanSkills.length === 0) {
    throw new HttpError(400, "Add at least one skill.");
  }
  if (cleanSkills.length > 15 || cleanSkills.some((s) => s.length > 40)) {
    throw new HttpError(400, "Provide up to 15 skills, each 40 characters or fewer.");
  }
  return cleanSkills;
}

function parsePastWork(pastWork) {
  if (!Array.isArray(pastWork) || pastWork.length > 10) {
    throw new HttpError(400, "Past work must be an array of up to 10 items.");
  }
  return pastWork.map((item) => {
    if (!item || typeof item !== "object") {
      throw new HttpError(400, "Invalid past work item.");
    }
    const title = typeof item.title === "string" ? item.title.trim() : "";
    const link = typeof item.link === "string" ? item.link.trim() : "";
    if (!title || title.length > 100) {
      throw new HttpError(400, "Each past work title must be 1 to 100 characters.");
    }
    if (link && (link.length > 300 || !isValidHttpUrl(link))) {
      throw new HttpError(400, "Past work links must start with http:// or https://.");
    }
    return { title, link };
  });
}

// GET /onboarding/role - Render Role Selection screen
export const getRolePage = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.userId });

    if (profile?.isOnboarded) {
      return res.redirect("/");
    }

    return res.render("onboarding/role", {
      user: req.user,
      currentRole: profile?.role || null,
    });
  } catch {
    return res.redirect("/");
  }
};

// POST /onboarding/role - Save selected role (FOUNDER, JOINER, BOTH)
export const saveRole = async (req, res) => {
  const { role } = req.body ?? {};

  if (!ALLOWED_ROLES.includes(role)) {
    throw new HttpError(400, "Invalid role selected.");
  }

  await Profile.findOneAndUpdate(
    { userId: req.user.userId },
    { userId: req.user.userId, role },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
  );

  return res.status(200).json({
    success: true,
    message: "Role saved successfully.",
    nextStep: "/onboarding/profile",
  });
};

// GET /onboarding/profile - Render Profile Setup screen
export const getProfilePage = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.userId });

    if (!profile || !profile.role) {
      return res.redirect("/onboarding/role");
    }

    if (profile.isOnboarded) {
      return res.redirect("/");
    }

    return res.render("onboarding/profile", {
      user: req.user,
      role: profile.role,
    });
  } catch {
    return res.redirect("/onboarding/role");
  }
};

// POST /onboarding/profile - Save Profile Details & Complete Onboarding
export const saveProfile = async (req, res) => {
  const body = req.body ?? {};
  const { fullName, college, hoursPerWeek, pastWork, stage, skills } = body;

  if (typeof fullName !== "string" || !fullName.trim()) {
    throw new HttpError(400, "Full Name is required.");
  }
  const cleanName = fullName.trim();
  if (cleanName.length > 80) {
    throw new HttpError(400, "Full Name must be 80 characters or fewer.");
  }

  if (typeof college !== "string" || !ALLOWED_COLLEGES.has(college.trim())) {
    throw new HttpError(400, "Please select a college from the list.");
  }

  const updateData = {
    fullName: cleanName,
    college: college.trim(),
    isOnboarded: true,
  };

  for (const [key, [path, max, label]] of Object.entries(TEXT_FIELDS)) {
    const value = body[key];
    if (value === undefined) continue;
    if (typeof value !== "string" || value.trim().length > max) {
      throw new HttpError(400, `${label} must be ${max} characters or fewer.`);
    }
    updateData[path] = value.trim();
  }

  if (hoursPerWeek !== undefined && hoursPerWeek !== null && hoursPerWeek !== "") {
    const parsedHours = Number(hoursPerWeek);
    if (!Number.isInteger(parsedHours) || parsedHours < 1 || parsedHours > 80) {
      throw new HttpError(400, "Hours per week must be a whole number between 1 and 80.");
    }
    updateData.hoursPerWeek = parsedHours;
  }

  if (skills !== undefined) {
    const cleanSkills = parseSkills(skills);
    updateData.skills = cleanSkills;
    updateData["joinerDetails.skills"] = cleanSkills; // legacy mirror
  }

  if (pastWork !== undefined) {
    updateData.pastWork = parsePastWork(pastWork);
  }

  if (stage !== undefined && stage !== "") {
    if (typeof stage !== "string" || !ALLOWED_STAGES.includes(stage.trim())) {
      throw new HttpError(400, "Invalid startup stage.");
    }
    updateData["founderDetails.stage"] = stage.trim();
  }

  const profile = await Profile.findOneAndUpdate(
    { userId: req.user.userId },
    { $set: updateData },
    { returnDocument: "after" }
  );

  if (!profile) {
    throw new HttpError(404, "Please select a role first.");
  }

  return res.status(200).json({
    success: true,
    message: "Profile completed! Welcome to Begin.",
    nextStep: "/",
    profile,
  });
};

// POST /onboarding/companion - Save chosen companion or "Not now"
export const saveCompanion = async (req, res) => {
  const { companion } = req.body ?? {};

  if (
    companion !== null &&
    (typeof companion !== "string" || !COMPANION_IDS.includes(companion))
  ) {
    throw new HttpError(400, "Invalid companion selected.");
  }

  const profile = await Profile.findOneAndUpdate(
    { userId: req.user.userId },
    { $set: { companion: companion ?? null, companionPromptSeen: true } },
    { returnDocument: "after" }
  );

  if (!profile) {
    throw new HttpError(404, "Profile not found.");
  }

  return res.status(200).json({
    success: true,
    message: companion ? `Kept ${companion}.` : "Companion skipped.",
    companion: profile.companion,
    companionPromptSeen: profile.companionPromptSeen,
    nextStep: "/",
  });
};
