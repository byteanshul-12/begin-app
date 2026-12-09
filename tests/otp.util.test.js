import { describe, expect, it } from "vitest";
import { generateOTP, hashOTP, verifyOTP } from "../utils/otp.js";

describe("otp utils", () => {
  it("generates 6-digit codes", () => {
    for (let i = 0; i < 50; i++) expect(generateOTP()).toMatch(/^\d{6}$/);
  });

  it("verifies only the matching code", () => {
    const hash = hashOTP("123456");
    expect(verifyOTP("123456", hash)).toBe(true);
    expect(verifyOTP("123457", hash)).toBe(false);
  });

  it("returns false for a malformed stored hash instead of throwing", () => {
    expect(verifyOTP("123456", "abc")).toBe(false);
  });
});
