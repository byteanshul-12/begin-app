import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../app.js";
import Profile from "../models/profile.model.js";
import { authCookie, createUser, VALID_COLLEGE } from "./helpers.js";

const app = createApp();

async function signedIn(profile = { role: "FOUNDER" }) {
  const user = await createUser({ profile });
  return { user, cookie: authCookie(user) };
}

const post = (path, cookie, body) =>
  request(app).post(`/onboarding${path}`).set("Cookie", cookie).send(body);

const validProfile = { fullName: "Asha Rao", college: VALID_COLLEGE, skills: ["React"] };

describe("auth guard", () => {
  it("redirects anonymous requests to login", async () => {
    const res = await request(app).post("/onboarding/role").send({ role: "FOUNDER" });
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe("/auth/login");
  });
});

describe("POST /onboarding/role", () => {
  it("saves a valid role, creating the profile", async () => {
    const user = await createUser();
    const res = await post("/role", authCookie(user), { role: "BOTH" });
    expect(res.status).toBe(200);
    expect((await Profile.findOne({ userId: user._id })).role).toBe("BOTH");
  });

  it("rejects an unknown role", async () => {
    const { cookie } = await signedIn();
    const res = await post("/role", cookie, { role: "CEO" });
    expect(res.status).toBe(400);
  });
});

describe("POST /onboarding/profile", () => {
  it("completes onboarding with trimmed, deduplicated values", async () => {
    const { user, cookie } = await signedIn();
    const res = await post("/profile", cookie, {
      ...validProfile,
      fullName: "  Asha Rao ",
      skills: "React, Node , React,",
      hoursPerWeek: "10",
      pastWork: [{ title: "Site", link: "https://asha.dev" }],
      startupName: "Begin",
      stage: "Idea",
    });

    expect(res.status).toBe(200);
    const profile = await Profile.findOne({ userId: user._id });
    expect(profile).toMatchObject({
      fullName: "Asha Rao",
      isOnboarded: true,
      hoursPerWeek: 10,
      founderDetails: { startupName: "Begin", stage: "Idea" },
    });
    expect(profile.skills).toEqual(["React", "Node"]);
    expect(profile.joinerDetails.skills).toEqual(["React", "Node"]);
  });

  it.each([
    [{ fullName: "" }, "Full Name is required."],
    [{ fullName: "x".repeat(81) }, "Full Name must be 80 characters or fewer."],
    [{ college: "Hogwarts" }, "Please select a college from the list."],
    [{ bio: "x".repeat(301) }, "Bio must be 300 characters or fewer."],
    [{ startupName: "x".repeat(101) }, "Startup name must be 100 characters or fewer."],
    [{ hoursPerWeek: 81 }, "Hours per week must be a whole number between 1 and 80."],
    [{ hoursPerWeek: 2.5 }, "Hours per week must be a whole number between 1 and 80."],
    [{ skills: [] }, "Add at least one skill."],
    [{ skills: Array.from({ length: 16 }, (_, i) => `s${i}`) }, "Provide up to 15 skills, each 40 characters or fewer."],
    [{ pastWork: [{ title: "Site", link: "javascript:alert(1)" }] }, "Past work links must start with http:// or https://."],
    [{ pastWork: [{ title: "" }] }, "Each past work title must be 1 to 100 characters."],
    [{ stage: "Unicorn" }, "Invalid startup stage."],
  ])("rejects %o", async (override, message) => {
    const { cookie } = await signedIn();
    const res = await post("/profile", cookie, { ...validProfile, ...override });
    expect(res.status).toBe(400);
    expect(res.body.message).toBe(message);
  });

  it("returns 404 when no role was chosen yet", async () => {
    const user = await createUser();
    const res = await post("/profile", authCookie(user), validProfile);
    expect(res.status).toBe(404);
  });
});

describe("POST /onboarding/companion", () => {
  it("saves a companion and marks the prompt as seen", async () => {
    const { user, cookie } = await signedIn();
    const res = await post("/companion", cookie, { companion: "meera" });
    expect(res.status).toBe(200);
    expect(await Profile.findOne({ userId: user._id })).toMatchObject({
      companion: "meera",
      companionPromptSeen: true,
    });
  });

  it("allows skipping with null", async () => {
    const { cookie } = await signedIn();
    const res = await post("/companion", cookie, { companion: null });
    expect(res.status).toBe(200);
    expect(res.body.companion).toBeNull();
  });

  it("rejects unknown companions", async () => {
    const { cookie } = await signedIn();
    expect((await post("/companion", cookie, { companion: "gandalf" })).status).toBe(400);
  });
});
