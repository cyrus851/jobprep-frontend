import { apiClient } from "./client";
import { APP_CONFIG } from "@constants/config";
import { mockDelay } from "@services/mocks";
import { BillingCycle, PlanTier } from "@/types";

export const premiumService = {
  async purchase(tier: PlanTier, cycle: BillingCycle): Promise<{ success: boolean }> {
    if (APP_CONFIG.useMocks) return mockDelay({ success: true }, 1600);
    const { data } = await apiClient.post("/premium/purchase", { tier, cycle });
    return data;
  },

  async restore(): Promise<{ success: boolean; tier: PlanTier | null }> {
    if (APP_CONFIG.useMocks) return mockDelay({ success: true, tier: null }, 900);
    const { data } = await apiClient.post("/premium/restore");
    return data;
  },
};
