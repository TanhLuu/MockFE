import { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { beforeEach, describe, expect, it, vi, type Mock } from "vitest";

vi.mock("../../../features/auth/api/authApi", () => ({
  authApi: { refresh: vi.fn() },
}));

import axiosClient from "../../../api/axiosClient";
import { authApi } from "../../../features/auth/api/authApi";

const respond = (
  config: InternalAxiosRequestConfig,
  status: number,
  data: unknown,
  contentType = "application/json"
) => ({ config, status, data, statusText: "", headers: { "content-type": contentType } });

describe("axiosClient", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.setItem("accessToken", "old");
    localStorage.setItem("refreshToken", "refresh-1");

    axiosClient.defaults.adapter = async (config) => {
      if (config.headers.Authorization === "Bearer new") {
        return respond(config, 200, config.url);
      }
      throw new AxiosError("expired", undefined, config, null, respond(config, 401, {}));
    };
  });

  it("refreshes once when several requests fail together", async () => {
    (authApi.refresh as Mock).mockResolvedValue({ accessToken: "new", refreshToken: "refresh-2" });

    const bodies = await Promise.all([axiosClient.get("/a"), axiosClient.get("/b")]);

    expect(bodies).toEqual(["/a", "/b"]);
    expect(authApi.refresh).toHaveBeenCalledTimes(1);
    expect(localStorage.getItem("refreshToken")).toBe("refresh-2");
  });

  it("ends the session and rejects every waiting request when the refresh fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    (authApi.refresh as Mock).mockRejectedValue(new Error("revoked"));

    const results = await Promise.allSettled([axiosClient.get("/a"), axiosClient.get("/b")]);

    expect(results.map((result) => result.status)).toEqual(["rejected", "rejected"]);
    expect(localStorage.getItem("accessToken")).toBeNull();
    expect(localStorage.getItem("refreshToken")).toBeNull();
  });

  it("keeps the whole response for file downloads", async () => {
    axiosClient.defaults.adapter = async (config) =>
      respond(config, 200, "file", "application/pdf");

    await expect(axiosClient.get("/report")).resolves.toMatchObject({ status: 200, data: "file" });
  });
});
