import React from "react";
import { ActivityIndicator, Pressable, StyleProp, View, ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "./Text";

type ButtonVariant = "primary" | "secondary" | "tinted" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type TypographyKey = "caption" | "button";

const sizeStyles: Record<ButtonSize, { height: number; paddingHorizontal: number; fontSize: TypographyKey }> = {
  sm: { height: 38, paddingHorizontal: 16, fontSize: "caption" },
  md: { height: 52, paddingHorizontal: 24, fontSize: "button" },
  lg: { height: 56, paddingHorizontal: 28, fontSize: "button" },
};

export function Button({
  label,
  onPress,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  fullWidth = true,
  icon,
  iconPosition = "left",
  style,
  testID,
}: ButtonProps) {
  const { colors, radii } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 16, stiffness: 340 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 16, stiffness: 340 });
  };

  const handlePress = () => {
    if (disabled || loading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  const textColorMap: Record<ButtonVariant, string> = {
    primary: colors.textInverse,
    secondary: colors.textInverse,
    danger: colors.textInverse,
    tinted: colors.primary,
    outline: colors.primary,
    ghost: colors.text,
  };

  const backgroundColorMap: Record<ButtonVariant, string> = {
    primary: colors.primary,
    secondary: colors.secondary,
    danger: colors.error,
    tinted: colors.primaryMuted,
    outline: "transparent",
    ghost: "transparent",
  };

  const textColor = textColorMap[variant];
  const backgroundColor = backgroundColorMap[variant];
  const dimensions = sizeStyles[size];

  const content = (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 }}>
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <>
          {icon && iconPosition === "left" ? icon : null}
          <Text variant={dimensions.fontSize} style={{ color: textColor, fontFamily: "Inter_600SemiBold" }}>
            {label}
          </Text>
          {icon && iconPosition === "right" ? icon : null}
        </>
      )}
    </View>
  );

  return (
    <AnimatedPressable
      testID={testID}
      disabled={disabled || loading}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        animatedStyle,
        {
          height: dimensions.height,
          paddingHorizontal: dimensions.paddingHorizontal,
          borderRadius: radii.full,
          alignSelf: fullWidth ? "stretch" : "flex-start",
          alignItems: "center",
          justifyContent: "center",
          opacity: disabled ? 0.4 : 1,
          borderWidth: variant === "outline" ? 1.5 : 0,
          borderColor: colors.primary,
          backgroundColor,
        },
        style,
      ]}
    >
      {content}
    </AnimatedPressable>
  );
}
