import { apiClient } from "./client";
import { APP_CONFIG } from "@constants/config";
import { mockDelay, mockNotifications } from "@services/mocks";
import { AppNotification } from "@/types";

export const notificationsService = {
  async list(): Promise<AppNotification[]> {
    if (APP_CONFIG.useMocks) return mockDelay(mockNotifications);
    const { data } = await apiClient.get<AppNotification[]>("/notifications");
    return data;
  },

  async markAllRead(): Promise<{ success: boolean }> {
    if (APP_CONFIG.useMocks) return mockDelay({ success: true }, 200);
    const { data } = await apiClient.post("/notifications/read-all");
    return data;
  },
};
