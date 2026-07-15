import React from "react";
import { View } from "react-native";
import { ActivityIndicator } from "react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "./Text";

interface LoadingIndicatorProps {
  label?: string;
  fullScreen?: boolean;
}

export function LoadingIndicator({ label, fullScreen = false }: LoadingIndicatorProps) {
  const { colors, spacing } = useTheme();

  return (
    <View
      style={{
        flex: fullScreen ? 1 : undefined,
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.md,
        padding: spacing["2xl"],
      }}
    >
      <ActivityIndicator size="large" color={colors.primary} />
      {label ? (
        <Text variant="body" color="secondary">
          {label}
        </Text>
      ) : null}
    </View>
  );
}
