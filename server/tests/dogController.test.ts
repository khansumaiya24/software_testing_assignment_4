


import { describe, it, expect, vi, afterEach } from "vitest";
import type { Request, Response } from "express";
import * as dogService from "../services/dogService";
import { getDogImage } from "../controllers/dogController";

describe("dogController", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("Test 3 (positive): returns success true and mocked JSON from service", async () => {
    const mockedDog = {
      imageUrl: "https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg",
      status: "success",
    };

    vi.spyOn(dogService, "getRandomDogImage").mockResolvedValue(mockedDog);

    const req = {} as Request;

    const jsonMock = vi.fn();
    const statusMock = vi.fn().mockReturnValue({ json: jsonMock });

    const res = {
      json: jsonMock,
      status: statusMock,
    } as unknown as Response;

    await getDogImage(req, res);

   
    expect(statusMock).not.toHaveBeenCalled();

    expect(jsonMock).toHaveBeenCalledWith({
      success: true,
      data: mockedDog,
    });
  });
});


