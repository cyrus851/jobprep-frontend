import React from "react";
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { useTheme } from "@theme/ThemeProvider";
import { ShadowKey } from "@theme/shadows";
import { RadiusKey } from "@theme/spacing";

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
  shadow?: ShadowKey;
  radius?: RadiusKey;
  bordered?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Card({
  children,
  onPress,
  style,
  padded = true,
  shadow = "sm",
  radius = "xl",
  bordered = true,
}: CardProps) {
  const { colors, spacing, radii, shadows } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const baseStyle: StyleProp<ViewStyle> = [
    {
      backgroundColor: colors.surface,
      borderRadius: radii[radius],
      padding: padded ? spacing.xl : 0,
      borderWidth: bordered ? StyleSheet.hairlineWidth : 0,
      borderColor: colors.hairline,
    },
    shadows[shadow],
    style,
  ];

  if (!onPress) {
    return <View style={baseStyle}>{children}</View>;
  }

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => (scale.value = withSpring(0.98, { damping: 15, stiffness: 300 }))}
      onPressOut={() => (scale.value = withSpring(1, { damping: 15, stiffness: 300 }))}
      style={[animatedStyle, baseStyle]}
    >
      {children}
    </AnimatedPressable>
  );
}
