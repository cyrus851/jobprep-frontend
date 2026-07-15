import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { router } from "expo-router";
import Animated, { ZoomIn } from "react-native-reanimated";
import { Crown } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Button } from "@components/ui/Button";
import { ConfettiOverlay } from "@components/feedback/ConfettiOverlay";
import { useTheme } from "@theme/ThemeProvider";
import { PRICING_PLANS } from "@constants/pricing";
import { PlanTier } from "@/types";

export function PurchaseSuccessScreen({ tier }: { tier: PlanTier }) {
  const { colors, spacing, radii } = useTheme();
  const [showConfetti, setShowConfetti] = useState(true);
  const plan = PRICING_PLANS.find((p) => p.tier === tier);

  useEffect(() => {
    const timeout = setTimeout(() => setShowConfetti(false), 2500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <Screen edges={["top", "bottom"]}>
      <ConfettiOverlay active={showConfetti} />
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.md }}>
        <Animated.View entering={ZoomIn.springify().duration(500)}>
          <View
            style={{
              width: 96,
              height: 96,
              borderRadius: radii["2xl"],
              backgroundColor: colors.primaryMuted,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Crown size={44} color={colors.primary} />
          </View>
        </Animated.View>
        <Text variant="h2" style={{ textAlign: "center" }}>
          Welcome to {plan?.name ?? "Premium"}!
        </Text>
        <Text variant="body" color="secondary" style={{ textAlign: "center" }}>
          You now have access to all {plan?.name} features. Let's put them to work.
        </Text>
        <Button label="Start Exploring" onPress={() => router.replace("/(tabs)/home" as never)} style={{ marginTop: spacing.xl }} />
      </View>
    </Screen>
  );
}
