import React, { useState } from "react";
import { Pressable, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { Plus } from "lucide-react-native";
import { Card } from "@components/ui/Card";
import { Text } from "@components/ui/Text";
import { Button } from "@components/ui/Button";
import { useTheme } from "@theme/ThemeProvider";

interface AddItemPanelProps {
  label: string;
  children: React.ReactNode;
  onSave: () => void;
  disabled?: boolean;
}

export function AddItemPanel({ label, children, onSave, disabled }: AddItemPanelProps) {
  const { colors, spacing, radii } = useTheme();
  const [expanded, setExpanded] = useState(false);

  if (!expanded) {
    return (
      <Pressable onPress={() => setExpanded(true)}>
        <View
          style={{
            borderWidth: 1.5,
            borderStyle: "dashed",
            borderColor: colors.border,
            borderRadius: radii.md,
            padding: spacing.lg,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: spacing.sm,
          }}
        >
          <Plus size={18} color={colors.primary} />
          <Text variant="bodyMedium" color="primary">
            {label}
          </Text>
        </View>
      </Pressable>
    );
  }

  return (
    <Animated.View entering={FadeIn.duration(200)}>
      <Card shadow="xs">
        <View style={{ gap: spacing.md }}>{children}</View>
        <View style={{ flexDirection: "row", gap: spacing.md, marginTop: spacing.lg }}>
          <Button label="Cancel" variant="outline" onPress={() => setExpanded(false)} style={{ flex: 1 }} />
          <Button
            label="Save"
            disabled={disabled}
            onPress={() => {
              onSave();
              setExpanded(false);
            }}
            style={{ flex: 1 }}
          />
        </View>
      </Card>
    </Animated.View>
  );
}
