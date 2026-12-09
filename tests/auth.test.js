import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createApp } from "../app.js";
import Auth from "../models/auth.model.js";
import EmailOTP from "../models/otp.model.js";
import sendOTPEmail from "../services/email.service.js";
import { authCookie, createOtp, createUser, VALID_COLLEGE } from "./helpers.js";

vi.mock("../services/email.service.js", () => ({
  default: vi.fn().mockResolvedValue({ id: "email_test" }),
}));

const app = createApp();

const sendOtp = (body) => request(app).post("/api/auth/send-otp").send(body);
const verifyOtp = (body) => request(app).post("/api/auth/verify-otp").send(body);

beforeEach(() => {
  vi.mocked(sendOTPEmail).mockClear();
});

describe("POST /api/auth/send-otp", () => {
  it("rejects missing fields and unknown purposes", async () => {
    expect((await sendOtp({ email: "a@example.com" })).status).toBe(400);
    const res = await sendOtp({ email: "a@example.com", purpose: "RESET" });
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid purpose.");
  });

  it("sends a code for signup and stores only its hash", async () => {
    const res = await sendOtp({ email: "  New@Example.com ", purpose: "signup" });

    expect(res.status).toBe(200);
    expect(sendOTPEmail).toHaveBeenCalledOnce();
    const { to, otp, purpose } = vi.mocked(sendOTPEmail).mock.calls[0][0];
    expect(to).toBe("new@example.com");
    expect(purpose).toBe("SIGNUP");
    expect(otp).toMatch(/^\d{6}$/);

    const record = await EmailOTP.findOne({ email: "new@example.com" });
    expect(record.otpHash).not.toContain(otp);
  });

  it("enforces a 60 second cooldown per email", async () => {
    await sendOtp({ email: "cool@example.com", purpose: "SIGNUP" });
    const res = await sendOtp({ email: "cool@example.com", purpose: "SIGNUP" });
    expect(res.status).toBe(429);
  });

  it("returns 404 when logging in to an unknown account", async () => {
    const res = await sendOtp({ email: "ghost@example.com", purpose: "LOGIN" });
    expect(res.status).toBe(404);
    expect(sendOTPEmail).not.toHaveBeenCalled();
  });

  it("returns 409 when signing up with a verified email", async () => {
    await createUser({ email: "taken@example.com" });
    const res = await sendOtp({ email: "taken@example.com", purpose: "SIGNUP" });
    expect(res.status).toBe(409);
  });

  it("returns 403 for inactive accounts", async () => {
    await createUser({ email: "off@example.com", isActive: false });
    const res = await sendOtp({ email: "off@example.com", purpose: "LOGIN" });
    expect(res.status).toBe(403);
  });

  it("removes the stored code and hides the error when the email fails", async () => {
    vi.mocked(sendOTPEmail).mockRejectedValueOnce(new Error("Resend exploded: key=abc"));
    const res = await sendOtp({ email: "fail@example.com", purpose: "SIGNUP" });

    expect(res.status).toBe(500);
    expect(res.body.message).not.toContain("Resend");
    expect(await EmailOTP.countDocuments({ email: "fail@example.com" })).toBe(0);
  });
});

describe("POST /api/auth/verify-otp", () => {
  const email = "verify@example.com";

  it("creates the account on signup and sets a session cookie", async () => {
    await createOtp({ email });
    const res = await verifyOtp({ email, otp: "123456", purpose: "SIGNUP" });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ success: true, isOnboarded: false, nextStep: "/onboarding/role" });
    const cookie = res.headers["set-cookie"][0];
    expect(cookie).toMatch(/^token=/);
    expect(cookie).toMatch(/HttpOnly/);
    expect(cookie).toMatch(/Max-Age=604800/); // 7 days
    expect(await Auth.exists({ email, isEmailVerified: true })).toBeTruthy();
  });

  it("points onboarded users at the app", async () => {
    await createUser({ email, profile: { role: "BOTH", isOnboarded: true } });
    await createOtp({ email, purpose: "LOGIN" });
    const res = await verifyOtp({ email, otp: "123456", purpose: "LOGIN" });
    expect(res.body).toMatchObject({ isOnboarded: true, nextStep: "/" });
  });

  it("rejects a wrong code", async () => {
    await createOtp({ email });
    const res = await verifyOtp({ email, otp: "000000", purpose: "SIGNUP" });
    expect(res.status).toBe(400);
    expect(res.headers["set-cookie"]).toBeUndefined();
  });

  it("rejects expired codes", async () => {
    await createOtp({ email, expiresAt: new Date(Date.now() - 1000) });
    const res = await verifyOtp({ email, otp: "123456", purpose: "SIGNUP" });
    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/expired/);
  });

  it("locks the code after 5 wrong attempts, even when sent at once", async () => {
    await createOtp({ email });
    const guesses = Array.from({ length: 15 }, (_, i) =>
      verifyOtp({ email, otp: String(200000 + i), purpose: "SIGNUP" })
    );
    const statuses = (await Promise.all(guesses)).map((r) => r.status);

    expect(statuses).toContain(429);
    const correct = await verifyOtp({ email, otp: "123456", purpose: "SIGNUP" });
    expect(correct.status).not.toBe(200);
  });

  it("accepts a code only once when submitted in parallel", async () => {
    await createOtp({ email });
    const results = await Promise.all(
      Array.from({ length: 5 }, () => verifyOtp({ email, otp: "123456", purpose: "SIGNUP" }))
    );
    expect(results.filter((r) => r.status === 200)).toHaveLength(1);
  });

  it("refuses inactive accounts", async () => {
    await createUser({ email, isActive: false });
    await createOtp({ email, purpose: "LOGIN" });
    const res = await verifyOtp({ email, otp: "123456", purpose: "LOGIN" });
    expect(res.status).toBe(403);
  });
});

describe("GET /api/auth/me", () => {
  it("returns 401 without a session", async () => {
    const res = await request(app).get("/api/auth/me");
    expect(res.status).toBe(401);
  });

  it("returns 401 for a tampered token", async () => {
    const res = await request(app).get("/api/auth/me").set("Cookie", "token=not-a-jwt");
    expect(res.status).toBe(401);
  });

  it("returns the user and profile", async () => {
    const user = await createUser({
      profile: {
        role: "JOINER",
        fullName: "Asha Rao",
        college: VALID_COLLEGE,
        joinerDetails: { skills: ["Figma"] },
        isOnboarded: true,
      },
    });
    const res = await request(app).get("/api/auth/me").set("Cookie", authCookie(user));

    expect(res.status).toBe(200);
    expect(res.body.user).toMatchObject({
      id: String(user._id),
      email: user.email,
      isOnboarded: true,
      profile: { fullName: "Asha Rao", role: "JOINER", skills: ["Figma"], companion: null },
    });
  });

  it("returns 401 once the account is deactivated", async () => {
    const user = await createUser();
    await Auth.updateOne({ _id: user._id }, { isActive: false });
    const res = await request(app).get("/api/auth/me").set("Cookie", authCookie(user));
    expect(res.status).toBe(401);
  });
});

describe("logout", () => {
  it("clears the cookie on POST", async () => {
    const res = await request(app).post("/api/auth/logout");
    expect(res.status).toBe(302);
    expect(res.headers["set-cookie"][0]).toMatch(/^token=;/);
  });

  it("does not log out on GET", async () => {
    const res = await request(app).get("/api/auth/logout");
    expect(res.status).toBe(404);
  });
});
