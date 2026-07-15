import React from "react";
import { Pressable, View } from "react-native";
import Animated, { SlideInDown, SlideOutDown } from "react-native-reanimated";
import { X } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "./Text";

interface SnackbarProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

export function Snackbar({ message, actionLabel, onAction, onDismiss }: SnackbarProps) {
  const { colors, radii, spacing } = useTheme();

  return (
    <Animated.View
      entering={SlideInDown.duration(250)}
      exiting={SlideOutDown.duration(200)}
      style={{
        position: "absolute",
        left: spacing.xl,
        right: spacing.xl,
        bottom: spacing["3xl"],
        backgroundColor: colors.text,
        borderRadius: radii.md,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: spacing.md,
      }}
    >
      <Text variant="body" style={{ color: colors.textInverse, flex: 1 }}>
        {message}
      </Text>
      {actionLabel ? (
        <Pressable onPress={onAction}>
          <Text variant="bodyMedium" color="primary">
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
      {onDismiss ? (
        <Pressable onPress={onDismiss} hitSlop={8}>
          <X size={18} color={colors.textInverse} />
        </Pressable>
      ) : null}
    </Animated.View>
  );
}
