import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { X } from "lucide-react-native";
import Toast from "react-native-toast-message";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { SectionHeader } from "@components/ui/SectionHeader";
import { PricingCard } from "@components/cards/PricingCard";
import { useTheme } from "@theme/ThemeProvider";
import { useAuthStore } from "@store/authStore";
import { usePremiumStore } from "@store/premiumStore";
import { usePurchasePlan, useRestorePurchase } from "@hooks/usePremium";
import { PRICING_PLANS } from "@constants/pricing";
import { BillingToggle } from "./BillingToggle";
import { ComparisonTable } from "./ComparisonTable";

export function PremiumScreen() {
  const { colors, spacing } = useTheme();
  const user = useAuthStore((s) => s.user);
  const billingCycle = usePremiumStore((s) => s.billingCycle);
  const setBillingCycle = usePremiumStore((s) => s.setBillingCycle);

  const { mutateAsync: purchase } = usePurchasePlan();
  const { mutateAsync: restore, isPending: isRestoring } = useRestorePurchase();

  const handleSelect = async (tier: (typeof PRICING_PLANS)[number]["tier"]) => {
    if (tier === "free") {
      router.back();
      return;
    }
    await purchase({ tier, cycle: billingCycle });
    router.replace(`/(premium)/success?tier=${tier}` as never);
  };

  const handleRestore = async () => {
    const result = await restore();
    if (result.tier) {
      Toast.show({ type: "success", text1: "Purchase restored" });
    } else {
      Toast.show({ type: "info", text1: "No purchases found" });
    }
  };

  return (
    <Screen edges={["top", "bottom"]}>
      <View style={{ flexDirection: "row", justifyContent: "flex-end", marginTop: spacing.md, marginBottom: spacing.md }}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <X size={24} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
        <Text variant="display" style={{ marginBottom: spacing.xs }}>
          Go Premium
        </Text>
        <Text variant="body" color="secondary" style={{ marginBottom: spacing["2xl"] }}>
          Unlock unlimited practice and CV tools.
        </Text>

        <View style={{ marginBottom: spacing["2xl"] }}>
          <BillingToggle value={billingCycle} onChange={setBillingCycle} />
        </View>

        <View style={{ gap: spacing.lg, marginBottom: spacing["2xl"] }}>
          {PRICING_PLANS.map((plan) => (
            <PricingCard
              key={plan.tier}
              plan={plan}
              billingCycle={billingCycle}
              isCurrent={user?.planTier === plan.tier}
              onSelect={() => handleSelect(plan.tier)}
            />
          ))}
        </View>

        <SectionHeader title="Compare Plans" />
        <ComparisonTable />

        <Pressable onPress={handleRestore} disabled={isRestoring} style={{ alignSelf: "center", marginTop: spacing["2xl"] }}>
          <Text variant="bodyMedium" color="primary">
            {isRestoring ? "Restoring…" : "Restore Purchase"}
          </Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}
