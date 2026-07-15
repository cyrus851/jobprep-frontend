import React from "react";
import { Dimensions, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Check } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "@components/ui/Text";
import { OnboardingPage } from "./onboardingContent";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const HERO_SIZE = 240;

export function OnboardingPageView({ page }: { page: OnboardingPage }) {
  const { colors, spacing, radii, shadows } = useTheme();
  const Icon = page.icon;

  return (
    <View style={{ width: SCREEN_WIDTH, paddingHorizontal: spacing["2xl"], alignItems: "center" }}>
      <View
        style={{
          width: HERO_SIZE,
          height: HERO_SIZE,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: spacing["3xl"],
        }}
      >
        <View
          style={{
            position: "absolute",
            width: HERO_SIZE,
            height: HERO_SIZE,
            borderRadius: HERO_SIZE / 2,
            backgroundColor: page.gradient[0],
            opacity: 0.12,
          }}
        />
        <View
          style={{
            position: "absolute",
            width: 190,
            height: 190,
            borderRadius: 95,
            backgroundColor: page.gradient[1],
            opacity: 0.14,
          }}
        />
        <View
          style={{
            position: "absolute",
            top: 6,
            right: 18,
            width: 46,
            height: 46,
            borderRadius: 16,
            backgroundColor: page.gradient[1],
            opacity: 0.35,
          }}
        />
        <View
          style={{
            position: "absolute",
            bottom: 18,
            left: 10,
            width: 30,
            height: 30,
            borderRadius: radii.full,
            backgroundColor: page.gradient[0],
            opacity: 0.3,
          }}
        />

        <View
          style={{
            width: 148,
            height: 148,
            borderRadius: radii["3xl"],
            backgroundColor: colors.surface,
            alignItems: "center",
            justifyContent: "center",
            ...shadows.xl,
          }}
        >
          <LinearGradient
            colors={page.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              width: 92,
              height: 92,
              borderRadius: radii.xl,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon size={40} color="#FFFFFF" />
          </LinearGradient>
        </View>
      </View>

      <Text variant="h1" style={{ textAlign: "center", marginBottom: spacing.md }}>
        {page.headline}
      </Text>
      <Text variant="bodyLarge" color="secondary" style={{ textAlign: "center", marginBottom: spacing.xl }}>
        {page.description}
      </Text>

      {page.bullets ? (
        <View style={{ gap: spacing.sm, alignSelf: "stretch" }}>
          {page.bullets.map((bullet) => (
            <View
              key={bullet}
              style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm, justifyContent: "center" }}
            >
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: radii.full,
                  backgroundColor: colors.successMuted,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Check size={13} color={colors.success} />
              </View>
              <Text variant="bodyMedium">{bullet}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}
