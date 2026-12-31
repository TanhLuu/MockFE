import axios, { type AxiosInstance } from "axios";
import { API_BASE_URL } from "./config";

/** Client for the auth endpoints; sends no token and does not try to refresh one. */
const axiosAuth: AxiosInstance = axios.create({
  baseURL: `${API_BASE_URL}/iam`,
  headers: { "Content-Type": "application/json" },
});

export default axiosAuth;
