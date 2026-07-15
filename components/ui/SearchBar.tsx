import React from "react";
import { Pressable, TextInput, View } from "react-native";
import { Search, X } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onSubmit?: () => void;
  autoFocus?: boolean;
}

export function SearchBar({ value, onChangeText, placeholder = "Search", onSubmit, autoFocus }: SearchBarProps) {
  const { colors, radii, spacing } = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.fill,
        borderRadius: radii.full,
        paddingHorizontal: spacing.lg,
        height: 44,
        gap: spacing.sm,
      }}
    >
      <Search size={17} color={colors.textTertiary} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
        autoFocus={autoFocus}
        onSubmitEditing={onSubmit}
        returnKeyType="search"
        style={{ flex: 1, fontSize: 15, letterSpacing: -0.1, fontFamily: "Inter_400Regular", color: colors.text }}
      />
      {value.length > 0 ? (
        <Pressable hitSlop={12} onPress={() => onChangeText("")}>
          <X size={17} color={colors.textTertiary} />
        </Pressable>
      ) : null}
    </View>
  );
}
