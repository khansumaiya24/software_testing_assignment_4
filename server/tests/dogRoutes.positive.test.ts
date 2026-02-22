



import { describe, it, expect, vi } from "vitest";
import request from "supertest";

vi.mock("../controllers/dogController", () => ({
  getDogImage: (_req: any, res: any) =>
    res.status(200).json({
      success: true,
      data: {
        imageUrl: "https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg",
        status: "success",
      },
    }),
}));

import { app } from "../index";

describe("dogRoutes (positive)", () => {
  it("Test 4: GET /api/dogs/random returns 200, success true, imageUrl contains mocked url", async () => {
    const res = await request(app).get("/api/dogs/random");

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.imageUrl).toContain("stbernard");
  });
});