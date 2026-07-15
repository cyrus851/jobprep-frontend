import React, { useMemo } from "react";
import { View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Quote } from "lucide-react-native";
import { Text } from "@components/ui/Text";
import { useTheme } from "@theme/ThemeProvider";

const QUOTES = [
  "Success is where preparation and opportunity meet.",
  "The expert in anything was once a beginner.",
  "Confidence comes from preparation.",
  "Every interview is practice for the next opportunity.",
  "Small daily improvements lead to big results.",
];

export function MotivationalQuote() {
  const { colors, spacing, radii } = useTheme();
  const quote = useMemo(() => QUOTES[new Date().getDate() % QUOTES.length], []);

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ borderRadius: radii.lg, padding: spacing.xl, flexDirection: "row", gap: spacing.md, alignItems: "flex-start" }}
    >
      <Quote size={22} color="rgba(255,255,255,0.85)" />
      <Text variant="bodyMedium" style={{ color: "#FFFFFF", flex: 1 }}>
        {quote}
      </Text>
    </LinearGradient>
  );
}
