import React from "react";
import { View } from "react-native";
import { LucideIcon } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Card } from "@components/ui/Card";
import { Text } from "@components/ui/Text";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  iconColor?: string;
  iconBackground?: string;
}

export function StatCard({ icon: Icon, label, value, iconColor, iconBackground }: StatCardProps) {
  const { colors, spacing, radii } = useTheme();

  return (
    <Card style={{ flex: 1 }} shadow="xs" padded>
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: radii.sm,
          backgroundColor: iconBackground ?? colors.primaryMuted,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: spacing.md,
        }}
      >
        <Icon size={20} color={iconColor ?? colors.primary} />
      </View>
      <Text variant="h2">{value}</Text>
      <Text variant="caption" color="secondary">
        {label}
      </Text>
    </Card>
  );
}
