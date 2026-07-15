import React from "react";
import { View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Flame } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "@components/ui/Text";
import { ProgressRing } from "@components/ui/ProgressRing";
import { Badge } from "@components/ui/Badge";

interface ReadinessCardProps {
  score: number;
  streakDays: number;
}

export function ReadinessCard({ score, streakDays }: ReadinessCardProps) {
  const { colors, spacing, radii, shadows, isDark } = useTheme();

  return (
    <LinearGradient
      colors={isDark ? [colors.surface, colors.surfaceElevated] : [colors.primaryMuted, colors.secondaryMuted]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        borderRadius: radii.xl,
        padding: spacing.xl,
        borderWidth: 1,
        borderColor: colors.hairline,
        ...shadows.md,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <View style={{ flex: 1, gap: spacing.sm, paddingRight: spacing.md }}>
          <Text variant="eyebrow" color="secondary">
            TODAY&apos;S READINESS
          </Text>
          <Text variant="h2">
            {score >= 80 ? "You're interview-ready!" : score >= 50 ? "Good progress!" : "Let's build momentum"}
          </Text>
          <Badge label={`${streakDays}-day streak`} variant="warning" icon={<Flame size={12} color="#F59E0B" />} />
        </View>
        <ProgressRing progress={score} size={88} strokeWidth={8} />
      </View>
    </LinearGradient>
  );
}
