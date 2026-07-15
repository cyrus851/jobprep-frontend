import React from "react";
import { View } from "react-native";
import * as Icons from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "@components/ui/Text";
import { ProgressRing } from "@components/ui/ProgressRing";
import { Achievement } from "@/types";

interface AchievementBadgeProps {
  achievement: Achievement;
}

export function AchievementBadge({ achievement }: AchievementBadgeProps) {
  const { colors, radii, spacing } = useTheme();
  const unlocked = !!achievement.unlockedAt;
  const IconComponent = (Icons as unknown as Record<string, Icons.LucideIcon>)[achievement.icon] ?? Icons.Award;
  const progress = (achievement.progress / achievement.target) * 100;

  return (
    <View style={{ alignItems: "center", width: 88, gap: spacing.xs }}>
      <View style={{ opacity: unlocked ? 1 : 0.45 }}>
        <ProgressRing progress={progress} size={72} strokeWidth={5} showPercent={false} />
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: radii.full,
              backgroundColor: unlocked ? colors.primaryMuted : colors.borderMuted,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconComponent size={22} color={unlocked ? colors.primary : colors.textSecondary} />
          </View>
        </View>
      </View>
      <Text variant="caption" style={{ textAlign: "center" }} numberOfLines={2}>
        {achievement.title}
      </Text>
    </View>
  );
}
