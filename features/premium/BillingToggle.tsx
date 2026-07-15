import React from "react";
import { Pressable, View } from "react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "@components/ui/Text";
import { Badge } from "@components/ui/Badge";
import { BillingCycle } from "@/types";

export function BillingToggle({ value, onChange }: { value: BillingCycle; onChange: (cycle: BillingCycle) => void }) {
  const { colors, radii, spacing } = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: colors.surface,
        borderRadius: radii.full,
        padding: 4,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      {(["monthly", "yearly"] as BillingCycle[]).map((cycle) => (
        <Pressable
          key={cycle}
          onPress={() => onChange(cycle)}
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: spacing.sm,
            paddingVertical: spacing.sm,
            borderRadius: radii.full,
            backgroundColor: value === cycle ? colors.primary : "transparent",
          }}
        >
          <Text
            variant="bodyMedium"
            style={{ color: value === cycle ? "#FFFFFF" : colors.text, textTransform: "capitalize" }}
          >
            {cycle}
          </Text>
          {cycle === "yearly" ? <Badge label="Save 33%" variant={value === cycle ? "neutral" : "success"} /> : null}
        </Pressable>
      ))}
    </View>
  );
}
