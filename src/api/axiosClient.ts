import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { authApi } from "../features/auth/api/authApi";
import { API_BASE_URL } from "./config";

const FILE_TYPES = [
  "application/pdf",
  "application/octet-stream",
  "application/vnd",
  "text/csv",
];

const axiosClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshing: Promise<string | null> | null = null;

async function requestNewTokens(): Promise<string | null> {
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) return null;

  try {
    const accessToken = localStorage.getItem("accessToken") ?? undefined;
    const tokens = await authApi.refresh(refreshToken, accessToken);
    if (!tokens?.accessToken || !tokens?.refreshToken) return null;

    localStorage.setItem("accessToken", tokens.accessToken);
    localStorage.setItem("refreshToken", tokens.refreshToken);
    return tokens.accessToken;
  } catch {
    return null;
  }
}

/** Requests that fail together share one refresh. */
function refreshAccessToken(): Promise<string | null> {
  refreshing ??= requestNewTokens().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    const contentType = String(response.headers["content-type"] ?? "");
    const isFile = FILE_TYPES.some((type) => contentType.includes(type));

    // Downloads need the headers (file name), JSON callers only need the body.
    return isFile ? response : response.data;
  },
  async (error: AxiosError) => {
    const request = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean })
      | undefined;

    if (error.response?.status !== 401 || !request || request._retry) {
      return Promise.reject(error);
    }

    request._retry = true;
    const accessToken = await refreshAccessToken();
    if (!accessToken) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      window.location.assign("/login");
      return Promise.reject(error);
    }

    request.headers.Authorization = `Bearer ${accessToken}`;
    return axiosClient(request);
  }
);

export default axiosClient;
