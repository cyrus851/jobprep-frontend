import React from "react";
import { Pressable, View } from "react-native";
import { Trash2 } from "lucide-react-native";
import { Card } from "@components/ui/Card";
import { Text } from "@components/ui/Text";
import { useTheme } from "@theme/ThemeProvider";

export function CvListItemRow({ title, subtitle, onRemove }: { title: string; subtitle?: string; onRemove: () => void }) {
  const { colors, spacing } = useTheme();

  return (
    <Card shadow="xs" style={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
      <View style={{ flex: 1 }}>
        <Text variant="bodyMedium" numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text variant="caption" color="secondary" numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <Pressable onPress={onRemove} hitSlop={10}>
        <Trash2 size={18} color={colors.textSecondary} />
      </Pressable>
    </Card>
  );
}
