import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../app.js";

const app = createApp();

describe("send-otp rate limit", () => {
  it("blocks an IP after 10 requests in the window", async () => {
    const statuses = [];
    for (let i = 0; i < 11; i++) {
      const res = await request(app)
        .post("/api/auth/send-otp")
        .send({ email: `nobody${i}@example.com`, purpose: "LOGIN" });
      statuses.push(res.status);
    }
    expect(statuses.slice(0, 10).every((s) => s === 404)).toBe(true);
    expect(statuses[10]).toBe(429);
  });
});
