import { describe, expect, it } from "vitest";
import { COLLEGES, onboardingProfileSchema, verifyOtpSchema } from "./schemas";

const valid = { fullName: "Asha Rao", college: COLLEGES[0].name, skills: ["React"] };

describe("onboardingProfileSchema", () => {
  it("accepts a minimal profile and fills defaults", () => {
    const parsed = onboardingProfileSchema.parse(valid);
    expect(parsed).toMatchObject({ bio: "", pastWork: [], stage: "" });
  });

  it("coerces hours per week and enforces the range", () => {
    expect(onboardingProfileSchema.parse({ ...valid, hoursPerWeek: "12" }).hoursPerWeek).toBe(12);
    expect(onboardingProfileSchema.safeParse({ ...valid, hoursPerWeek: "81" }).success).toBe(false);
  });

  it.each([
    ["unknown college", { college: "Hogwarts" }],
    ["no skills", { skills: [] }],
    ["non-http link", { pastWork: [{ title: "X", link: "javascript:alert(1)" }] }],
    ["unknown stage", { stage: "Unicorn" }],
  ])("rejects %s", (_label, override) => {
    expect(onboardingProfileSchema.safeParse({ ...valid, ...override }).success).toBe(false);
  });
});

describe("verifyOtpSchema", () => {
  it("requires exactly six digits", () => {
    const base = { email: "a@example.com", purpose: "LOGIN" };
    expect(verifyOtpSchema.safeParse({ ...base, otp: " 123456 " }).success).toBe(true);
    expect(verifyOtpSchema.safeParse({ ...base, otp: "12345" }).success).toBe(false);
    expect(verifyOtpSchema.safeParse({ ...base, otp: "12345a" }).success).toBe(false);
  });
});
