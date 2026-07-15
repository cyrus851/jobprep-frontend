import React from "react";
import { Pressable, View } from "react-native";
import { ChevronRight } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "./Text";

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export function SectionHeader({ title, actionLabel, onActionPress }: SectionHeaderProps) {
  const { colors, spacing } = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: spacing.lg,
      }}
    >
      <Text variant="h3">{title}</Text>
      {actionLabel ? (
        <Pressable
          onPress={onActionPress}
          style={{ flexDirection: "row", alignItems: "center", gap: 2 }}
          hitSlop={8}
        >
          <Text variant="caption" color="primary" style={{ fontFamily: "Inter_600SemiBold" }}>
            {actionLabel}
          </Text>
          <ChevronRight size={16} color={colors.primary} />
        </Pressable>
      ) : null}
    </View>
  );
}
