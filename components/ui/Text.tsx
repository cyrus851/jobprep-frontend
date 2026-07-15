import React from "react";
import { Text as RNText, TextProps as RNTextProps } from "react-native";
import { useTheme } from "@theme/ThemeProvider";
import { TypographyVariant } from "@theme/typography";

interface TextProps extends RNTextProps {
  variant?: TypographyVariant;
  color?: "default" | "secondary" | "tertiary" | "inverse" | "primary" | "success" | "warning" | "error";
}

export function Text({ variant = "body", color = "default", style, ...props }: TextProps) {
  const { colors, typography } = useTheme();

  const colorMap = {
    default: colors.text,
    secondary: colors.textSecondary,
    tertiary: colors.textTertiary,
    inverse: colors.textInverse,
    primary: colors.primary,
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
  };

  return (
    <RNText
      style={[typography[variant], { color: colorMap[color] }, style]}
      {...props}
    />
  );
}
