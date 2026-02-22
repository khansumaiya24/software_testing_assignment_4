


import { describe, it, expect, vi, afterEach } from "vitest";
import { getRandomDogImage } from "../services/dogService";

describe("dogService", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("Test 1 (positive): returns imageUrl same as message, status success, fetch called once", async () => {
    const mockedApiData = {
      message: "https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg",
      status: "success",
    };

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(mockedApiData),
    });

    vi.stubGlobal("fetch", fetchMock as any);

    const result = await getRandomDogImage();

    expect(result.imageUrl).toBe(mockedApiData.message);
    expect(result.status).toBe("success");
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("Test 2 (negative): rejects and throws exact error when response ok=false", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    });

    vi.stubGlobal("fetch", fetchMock as any);

    await expect(getRandomDogImage()).rejects.toThrowError(
      "Failed to fetch dog image: Dog API returned status 500"
    );
  });
});