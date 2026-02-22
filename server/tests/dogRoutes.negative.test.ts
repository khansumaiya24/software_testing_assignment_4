


import { describe, it, expect, vi } from "vitest";
import request from "supertest";

vi.mock("../controllers/dogController", () => ({
  getDogImage: (_req: any, res: any) =>
    res.status(500).json({
      success: false,
      error: "Failed to fetch dog image: Network error",
    }),
}));

import { app } from "../index";

describe("dogRoutes (negative)", () => {
  it("Test 5: GET /api/dogs/random returns 500 and error JSON", async () => {
    const res = await request(app).get("/api/dogs/random");

    expect(res.status).toBe(500);
    expect(res.body.success).toBe(false);
    expect(res.body.error).toBe("Failed to fetch dog image: Network error");
  });
});