import React from "react";
import { Pressable, Switch, View } from "react-native";
import { ChevronRight, LucideIcon } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "@components/ui/Text";

interface SettingsRowProps {
  icon: LucideIcon;
  label: string;
  description?: string;
  onPress?: () => void;
  toggle?: { value: boolean; onChange: (value: boolean) => void };
  destructive?: boolean;
}

export function SettingsRow({ icon: Icon, label, description, onPress, toggle, destructive }: SettingsRowProps) {
  const { colors, spacing, radii } = useTheme();

  return (
    <Pressable onPress={onPress} disabled={!!toggle} style={{ paddingVertical: spacing.md }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: radii.sm,
            backgroundColor: destructive ? colors.errorMuted : colors.primaryMuted,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={18} color={destructive ? colors.error : colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text variant="body" color={destructive ? "error" : "default"}>
            {label}
          </Text>
          {description ? (
            <Text variant="caption" color="secondary">
              {description}
            </Text>
          ) : null}
        </View>
        {toggle ? (
          <Switch
            value={toggle.value}
            onValueChange={toggle.onChange}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        ) : onPress ? (
          <ChevronRight size={18} color={colors.textSecondary} />
        ) : null}
      </View>
    </Pressable>
  );
}
