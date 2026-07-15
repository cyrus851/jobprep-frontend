import React from "react";
import { View } from "react-native";
import { LucideIcon } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "@theme/ThemeProvider";
import { Card } from "@components/ui/Card";
import { Text } from "@components/ui/Text";

interface QuickActionCardProps {
  icon: LucideIcon;
  label: string;
  onPress: () => void;
  gradient?: [string, string];
}

export function QuickActionCard({ icon: Icon, label, onPress, gradient }: QuickActionCardProps) {
  const { colors, radii, spacing } = useTheme();

  return (
    <Card onPress={onPress} style={{ flex: 1, overflow: "hidden" }} shadow="xs">
      {gradient ? (
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
        />
      ) : null}
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: radii.sm,
          backgroundColor: gradient ? "rgba(255,255,255,0.2)" : colors.primaryMuted,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: spacing.md,
        }}
      >
        <Icon size={22} color={gradient ? "#FFFFFF" : colors.primary} />
      </View>
      <Text variant="bodyMedium" style={gradient ? { color: "#FFFFFF" } : undefined}>
        {label}
      </Text>
    </Card>
  );
}
