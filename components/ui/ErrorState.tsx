import React from "react";
import { View } from "react-native";
import { AlertTriangle, LifeBuoy } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "./Text";
import { Button } from "./Button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  onSupport?: () => void;
}

export function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load this content. Please check your connection and try again.",
  onRetry,
  onSupport,
}: ErrorStateProps) {
  const { colors, spacing, radii } = useTheme();

  return (
    <View style={{ alignItems: "center", justifyContent: "center", padding: spacing["3xl"], gap: spacing.md }}>
      <View
        style={{
          width: 88,
          height: 88,
          borderRadius: radii["2xl"],
          backgroundColor: colors.errorMuted,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: spacing.sm,
        }}
      >
        <AlertTriangle size={36} color={colors.error} />
      </View>
      <Text variant="h3" style={{ textAlign: "center" }}>
        {title}
      </Text>
      <Text variant="body" color="secondary" style={{ textAlign: "center" }}>
        {description}
      </Text>
      <View style={{ flexDirection: "row", gap: spacing.md, marginTop: spacing.md }}>
        {onRetry ? <Button label="Try Again" onPress={onRetry} fullWidth={false} /> : null}
        {onSupport ? (
          <Button
            label="Contact Support"
            onPress={onSupport}
            variant="outline"
            fullWidth={false}
            icon={<LifeBuoy size={16} color={colors.primary} />}
          />
        ) : null}
      </View>
    </View>
  );
}
