import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";
import { authApi } from "../../../../../features/auth/api/authApi";
import axiosAuth from "../../../../../api/axiosAuth";

// ✅ Mock axiosAuth
vi.mock("../../../../../api/axiosAuth", () => ({
  default: {
    post: vi.fn(),
  },
}));

describe("authApi (Mocked)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("calls axiosAuth.post('/auth/login', data) and returns data", async () => {
    const mockData = { email: "a@test.com", password: "123" };
    const mockResponse = {
      data: { data: { accessToken: "abc", refreshToken: "xyz" } },
    };

    (axiosAuth.post as unknown as Mock).mockResolvedValueOnce(mockResponse);

    const result = await authApi.login(mockData);

    expect(axiosAuth.post).toHaveBeenCalledWith("/auth/login", mockData);
    expect(result).toEqual({ accessToken: "abc", refreshToken: "xyz" });
  });

  it("throws error when axiosAuth.post rejects", async () => {
    const mockData = { email: "a@test.com", password: "wrong" };
    const mockError = new Error("Network Error");

    (axiosAuth.post as unknown as Mock).mockRejectedValueOnce(mockError);

    await expect(authApi.login(mockData)).rejects.toThrow("Network Error");
  });
});
