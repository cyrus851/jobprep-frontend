import React from "react";
import { View } from "react-native";
import { Check, X } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Card } from "@components/ui/Card";
import { Text } from "@components/ui/Text";
import { PLAN_COMPARISON } from "@constants/pricing";

function CellValue({ value }: { value: boolean | string }) {
  const { colors } = useTheme();
  if (typeof value === "boolean") {
    return value ? <Check size={16} color={colors.success} /> : <X size={16} color={colors.textSecondary} />;
  }
  return (
    <Text variant="caption" style={{ textAlign: "center" }}>
      {value}
    </Text>
  );
}

export function ComparisonTable() {
  const { colors, spacing } = useTheme();

  return (
    <Card shadow="xs">
      <View style={{ flexDirection: "row", marginBottom: spacing.md }}>
        <View style={{ flex: 1.4 }} />
        <Text variant="caption" color="secondary" style={{ flex: 1, textAlign: "center", fontFamily: "Inter_600SemiBold" }}>
          Free
        </Text>
        <Text variant="caption" color="primary" style={{ flex: 1, textAlign: "center", fontFamily: "Inter_600SemiBold" }}>
          Pro
        </Text>
        <Text variant="caption" color="secondary" style={{ flex: 1, textAlign: "center", fontFamily: "Inter_600SemiBold" }}>
          Teams
        </Text>
      </View>
      {PLAN_COMPARISON.map((row, index) => (
        <View
          key={row.label}
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingVertical: spacing.sm,
            borderTopWidth: index === 0 ? 0 : 1,
            borderTopColor: colors.borderMuted,
          }}
        >
          <Text variant="caption" style={{ flex: 1.4 }}>
            {row.label}
          </Text>
          <View style={{ flex: 1, alignItems: "center" }}>
            <CellValue value={row.free} />
          </View>
          <View style={{ flex: 1, alignItems: "center" }}>
            <CellValue value={row.pro} />
          </View>
          <View style={{ flex: 1, alignItems: "center" }}>
            <CellValue value={row.teams} />
          </View>
        </View>
      ))}
    </Card>
  );
}
