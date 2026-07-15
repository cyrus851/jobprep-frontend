import React from "react";
import { Pressable } from "react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "./Text";

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export function Chip({ label, selected = false, onPress }: ChipProps) {
  const { colors, radii, spacing } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: selected ? colors.primary : colors.fill,
        borderRadius: radii.full,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.sm,
      }}
    >
      <Text
        variant="caption"
        style={{
          color: selected ? colors.textInverse : colors.text,
          fontFamily: "Inter_600SemiBold",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
