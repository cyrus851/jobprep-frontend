import { apiClient } from "./client";
import { APP_CONFIG } from "@constants/config";
import { mockAchievements, mockDelay, mockStatistics } from "@services/mocks";
import { Achievement, User, UserStatistics } from "@/types";

export const profileService = {
  async getStatistics(): Promise<UserStatistics> {
    if (APP_CONFIG.useMocks) return mockDelay(mockStatistics);
    const { data } = await apiClient.get<UserStatistics>("/profile/statistics");
    return data;
  },

  async getAchievements(): Promise<Achievement[]> {
    if (APP_CONFIG.useMocks) return mockDelay(mockAchievements);
    const { data } = await apiClient.get<Achievement[]>("/profile/achievements");
    return data;
  },

  async updateProfile(patch: Partial<User>): Promise<User> {
    if (APP_CONFIG.useMocks) return mockDelay(patch as User, 400);
    const { data } = await apiClient.patch<User>("/profile", patch);
    return data;
  },

  async deleteAccount(): Promise<{ success: boolean }> {
    if (APP_CONFIG.useMocks) return mockDelay({ success: true }, 500);
    const { data } = await apiClient.delete("/profile");
    return data;
  },
};
