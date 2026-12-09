import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import { createApp } from "../app.js";
import Auth from "../models/auth.model.js";

const app = createApp();

describe("error handling", () => {
  it("returns JSON 404 for unknown routes", async () => {
    const res = await request(app).get("/does-not-exist");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ success: false, message: "Not found." });
  });

  it("returns a plain message for malformed JSON", async () => {
    const res = await request(app)
      .post("/api/auth/send-otp")
      .set("Content-Type", "application/json")
      .send("{bad");
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid request body.");
  });

  it("hides internal error details", async () => {
    const spy = vi.spyOn(Auth, "findOne").mockRejectedValueOnce(new Error("db password=hunter2"));
    vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await request(app)
      .post("/api/auth/send-otp")
      .send({ email: "a@example.com", purpose: "LOGIN" });

    expect(res.status).toBe(500);
    expect(res.body.message).not.toContain("hunter2");
    spy.mockRestore();
  });
});
