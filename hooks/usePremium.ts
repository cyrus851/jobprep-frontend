import { useMutation } from "@tanstack/react-query";
import { premiumService } from "@services/api";
import { useAuthStore } from "@store/authStore";
import { usePremiumStore } from "@store/premiumStore";
import { BillingCycle, PlanTier } from "@/types";

export function usePurchasePlan() {
  const updateUser = useAuthStore((s) => s.updateUser);
  const setPurchasing = usePremiumStore((s) => s.setPurchasing);
  return useMutation({
    mutationFn: ({ tier, cycle }: { tier: PlanTier; cycle: BillingCycle }) =>
      premiumService.purchase(tier, cycle),
    onMutate: () => setPurchasing(true),
    onSuccess: (_, { tier }) => updateUser({ planTier: tier }),
    onSettled: () => setPurchasing(false),
  });
}

export function useRestorePurchase() {
  const updateUser = useAuthStore((s) => s.updateUser);
  return useMutation({
    mutationFn: () => premiumService.restore(),
    onSuccess: (result) => {
      if (result.tier) updateUser({ planTier: result.tier });
    },
  });
}
