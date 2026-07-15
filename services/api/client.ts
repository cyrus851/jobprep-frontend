import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { APP_CONFIG } from "@constants/config";
import { readAuthTokens, saveAuthTokens, clearAuthTokens } from "@config/secureStorage";
import { ApiError } from "@/types";

export const apiClient = axios.create({
  baseURL: APP_CONFIG.apiBaseUrl,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const tokens = await readAuthTokens();
  if (tokens?.accessToken) {
    config.headers.Authorization = `Bearer ${tokens.accessToken}`;
  }
  return config;
});

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  const tokens = await readAuthTokens();
  if (!tokens?.refreshToken) return null;

  const response = await axios.post(`${APP_CONFIG.apiBaseUrl}/auth/refresh`, {
    refreshToken: tokens.refreshToken,
  });

  const newTokens = response.data;
  await saveAuthTokens(newTokens);
  return newTokens.accessToken as string;
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;

    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        refreshPromise = refreshPromise ?? refreshAccessToken();
        const newAccessToken = await refreshPromise;
        refreshPromise = null;

        if (newAccessToken) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return apiClient(originalRequest);
        }
      } catch {
        await clearAuthTokens();
      }
    }

    const apiError: ApiError = {
      message:
        (error.response?.data as { message?: string } | undefined)?.message ??
        error.message ??
        "Something went wrong",
      code: (error.response?.data as { code?: string } | undefined)?.code ?? "UNKNOWN_ERROR",
      status: error.response?.status ?? 0,
    };
    return Promise.reject(apiError);
  },
);
