import { create } from "zustand";
import { BillingCycle, PlanTier } from "@/types";

interface PremiumState {
  billingCycle: BillingCycle;
  selectedTier: PlanTier;
  isPurchasing: boolean;
  setBillingCycle: (cycle: BillingCycle) => void;
  selectTier: (tier: PlanTier) => void;
  setPurchasing: (value: boolean) => void;
}

export const usePremiumStore = create<PremiumState>()((set) => ({
  billingCycle: "yearly",
  selectedTier: "pro",
  isPurchasing: false,
  setBillingCycle: (billingCycle) => set({ billingCycle }),
  selectTier: (selectedTier) => set({ selectedTier }),
  setPurchasing: (isPurchasing) => set({ isPurchasing }),
}));
