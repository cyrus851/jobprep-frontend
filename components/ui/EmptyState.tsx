import React from "react";
import { View } from "react-native";
import { LucideIcon } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "./Text";
import { Button } from "./Button";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  const { colors, spacing, radii } = useTheme();

  return (
    <View style={{ alignItems: "center", justifyContent: "center", padding: spacing["3xl"], gap: spacing.md }}>
      <View
        style={{
          width: 88,
          height: 88,
          borderRadius: radii["2xl"],
          backgroundColor: colors.primaryMuted,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: spacing.sm,
        }}
      >
        <Icon size={36} color={colors.primary} />
      </View>
      <Text variant="h3" style={{ textAlign: "center" }}>
        {title}
      </Text>
      <Text variant="body" color="secondary" style={{ textAlign: "center" }}>
        {description}
      </Text>
      {actionLabel ? (
        <Button label={actionLabel} onPress={onAction} fullWidth={false} style={{ marginTop: spacing.md }} />
      ) : null}
    </View>
  );
}
