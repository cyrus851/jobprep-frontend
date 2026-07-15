import React from "react";
import { View } from "react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "./Text";

type BadgeVariant = "primary" | "success" | "warning" | "error" | "neutral";

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  icon?: React.ReactNode;
}

export function Badge({ label, variant = "primary", icon }: BadgeProps) {
  const { colors, radii, spacing } = useTheme();

  const backgroundMap: Record<BadgeVariant, string> = {
    primary: colors.primaryMuted,
    success: colors.successMuted,
    warning: colors.warningMuted,
    error: colors.errorMuted,
    neutral: colors.borderMuted,
  };

  const textColorMap: Record<BadgeVariant, "primary" | "success" | "warning" | "error" | "secondary"> = {
    primary: "primary",
    success: "success",
    warning: "warning",
    error: "error",
    neutral: "secondary",
  };

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        backgroundColor: backgroundMap[variant],
        borderRadius: radii.full,
        paddingHorizontal: spacing.md,
        paddingVertical: 5,
        alignSelf: "flex-start",
      }}
    >
      {icon}
      <Text variant="footnote" color={textColorMap[variant]} style={{ fontFamily: "Inter_600SemiBold" }}>
        {label}
      </Text>
    </View>
  );
}
