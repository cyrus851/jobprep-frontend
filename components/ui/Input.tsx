import React, { forwardRef, useState } from "react";
import { Pressable, TextInput, TextInputProps, View } from "react-native";
import Animated, { useAnimatedStyle, withTiming } from "react-native-reanimated";
import { Eye, EyeOff } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "./Text";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  isPassword?: boolean;
}

export const Input = forwardRef<TextInput, InputProps>(
  ({ label, error, helperText, leftIcon, isPassword, secureTextEntry, style, onFocus, onBlur, multiline, ...props }, ref) => {
    const { colors, radii, spacing } = useTheme();
    const [isFocused, setIsFocused] = useState(false);
    const [hidePassword, setHidePassword] = useState(true);

    const borderStyle = useAnimatedStyle(() => ({
      borderColor: withTiming(error ? colors.error : isFocused ? colors.primary : "transparent", {
        duration: 150,
      }),
      backgroundColor: withTiming(isFocused ? colors.surface : colors.fill, { duration: 150 }),
    }));

    return (
      <View style={{ gap: spacing.xs }}>
        {label ? (
          <Text variant="caption" color="secondary" style={{ fontFamily: "Inter_500Medium" }}>
            {label}
          </Text>
        ) : null}
        <Animated.View
          style={[
            borderStyle,
            {
              flexDirection: "row",
              alignItems: multiline ? "flex-start" : "center",
              borderRadius: radii.sm,
              borderWidth: 1.5,
              paddingHorizontal: spacing.lg,
              paddingVertical: multiline ? spacing.md : 0,
              minHeight: multiline ? 100 : 54,
              gap: spacing.sm,
            },
          ]}
        >
          {leftIcon}
          <TextInput
            ref={ref}
            placeholderTextColor={colors.textTertiary}
            secureTextEntry={isPassword ? hidePassword : secureTextEntry}
            multiline={multiline}
            onFocus={(e) => {
              setIsFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            style={[
              {
                flex: 1,
                fontSize: 15,
                fontFamily: "Inter_400Regular",
                letterSpacing: -0.1,
                color: colors.text,
                height: multiline ? "100%" : undefined,
                textAlignVertical: multiline ? "top" : "center",
              },
              style,
            ]}
            {...props}
          />
          {isPassword ? (
            <Pressable hitSlop={12} onPress={() => setHidePassword((prev) => !prev)}>
              {hidePassword ? (
                <EyeOff size={20} color={colors.textTertiary} />
              ) : (
                <Eye size={20} color={colors.textTertiary} />
              )}
            </Pressable>
          ) : null}
        </Animated.View>
        {error ? (
          <Text variant="caption" color="error">
            {error}
          </Text>
        ) : helperText ? (
          <Text variant="caption" color="secondary">
            {helperText}
          </Text>
        ) : null}
      </View>
    );
  },
);

Input.displayName = "Input";
