import React from "react";
import { View } from "react-native";
import { Check, Sparkles } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "@theme/ThemeProvider";
import { Card } from "@components/ui/Card";
import { Text } from "@components/ui/Text";
import { Button } from "@components/ui/Button";
import { Badge } from "@components/ui/Badge";
import { formatCurrency } from "@utils/formatters";
import { BillingCycle, PricingPlan } from "@/types";

interface PricingCardProps {
  plan: PricingPlan;
  billingCycle: BillingCycle;
  isCurrent: boolean;
  onSelect: () => void;
}

export function PricingCard({ plan, billingCycle, isCurrent, onSelect }: PricingCardProps) {
  const { colors, spacing, radii } = useTheme();
  const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice / 12;

  return (
    <Card
      shadow={plan.highlighted ? "lg" : "xs"}
      style={{ borderWidth: plan.highlighted ? 2 : 0, borderColor: colors.primary, overflow: "hidden" }}
    >
      {plan.highlighted ? (
        <LinearGradient
          colors={[colors.primaryMuted, "transparent"]}
          style={{ position: "absolute", top: 0, left: 0, right: 0, height: 120 }}
        />
      ) : null}
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text variant="h3">{plan.name}</Text>
        {plan.highlighted ? (
          <Badge label="Most Popular" variant="primary" icon={<Sparkles size={12} color={colors.primary} />} />
        ) : null}
      </View>
      <Text variant="caption" color="secondary" style={{ marginTop: spacing.xs, marginBottom: spacing.lg }}>
        {plan.tagline}
      </Text>
      <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 4, marginBottom: spacing.lg }}>
        <Text variant="display">{formatCurrency(price)}</Text>
        {price > 0 ? (
          <Text variant="body" color="secondary" style={{ marginBottom: 6 }}>
            /mo
          </Text>
        ) : null}
      </View>
      <View style={{ gap: spacing.sm, marginBottom: spacing.xl }}>
        {plan.features.map((feature) => (
          <View key={feature} style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
            <View
              style={{
                width: 20,
                height: 20,
                borderRadius: radii.full,
                backgroundColor: colors.successMuted,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Check size={12} color={colors.success} />
            </View>
            <Text variant="body" style={{ flex: 1 }}>
              {feature}
            </Text>
          </View>
        ))}
      </View>
      <Button
        label={isCurrent ? "Current Plan" : plan.tier === "free" ? "Get Started" : "Choose Plan"}
        variant={plan.highlighted ? "primary" : "outline"}
        disabled={isCurrent}
        onPress={onSelect}
      />
    </Card>
  );
}
