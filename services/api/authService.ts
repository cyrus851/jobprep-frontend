import { apiClient } from "./client";
import { APP_CONFIG } from "@constants/config";
import { mockDelay, createMockTokens, mockUser } from "@services/mocks";
import { AuthTokens, User } from "@/types";
import { LoginFormValues, RegisterFormValues } from "@utils/validation";

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export const authService = {
  async login(values: LoginFormValues): Promise<AuthResponse> {
    if (APP_CONFIG.useMocks) {
      return mockDelay({ user: mockUser, tokens: createMockTokens() });
    }
    const { data } = await apiClient.post<AuthResponse>("/auth/login", values);
    return data;
  },

  async register(values: RegisterFormValues): Promise<AuthResponse> {
    if (APP_CONFIG.useMocks) {
      return mockDelay({
        user: { ...mockUser, fullName: values.fullName, email: values.email, emailVerified: false },
        tokens: createMockTokens(),
      });
    }
    const { data } = await apiClient.post<AuthResponse>("/auth/register", values);
    return data;
  },

  async verifyEmail(code: string): Promise<{ success: boolean }> {
    if (APP_CONFIG.useMocks) {
      return mockDelay({ success: code.length === APP_CONFIG.otpLength });
    }
    const { data } = await apiClient.post("/auth/verify-email", { code });
    return data;
  },

  async resendVerificationCode(): Promise<{ success: boolean }> {
    if (APP_CONFIG.useMocks) return mockDelay({ success: true }, 600);
    const { data } = await apiClient.post("/auth/resend-code");
    return data;
  },

  async requestPasswordReset(email: string): Promise<{ success: boolean }> {
    if (APP_CONFIG.useMocks) return mockDelay({ success: true });
    const { data } = await apiClient.post("/auth/forgot-password", { email });
    return data;
  },

  async resetPassword(password: string): Promise<{ success: boolean }> {
    if (APP_CONFIG.useMocks) return mockDelay({ success: true });
    const { data } = await apiClient.post("/auth/reset-password", { password });
    return data;
  },

  async logout(): Promise<void> {
    if (APP_CONFIG.useMocks) {
      await mockDelay(null, 200);
      return;
    }
    await apiClient.post("/auth/logout");
  },
};
