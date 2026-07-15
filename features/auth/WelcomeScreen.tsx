import React from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { Briefcase } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Button } from "@components/ui/Button";
import { useTheme } from "@theme/ThemeProvider";
import { APP_CONFIG } from "@constants/config";

export function WelcomeScreen() {
  const { colors, spacing, radii, shadows } = useTheme();

  return (
    <Screen edges={["top", "bottom"]}>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Animated.View entering={FadeInDown.duration(500).springify()} style={shadows.lg}>
          <LinearGradient
            colors={[colors.primary, colors.secondary]}
            start={{ x: 0.1, y: 0 }}
            end={{ x: 0.9, y: 1 }}
            style={{
              width: 100,
              height: 100,
              borderRadius: radii["3xl"],
              alignItems: "center",
              justifyContent: "center",
              marginBottom: spacing["2xl"],
            }}
          >
            <Briefcase size={44} color="#FFFFFF" strokeWidth={1.75} />
          </LinearGradient>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100).duration(500).springify()}>
          <Text variant="display" style={{ textAlign: "center" }}>
            {APP_CONFIG.name}
          </Text>
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(200).duration(500).springify()}>
          <Text variant="bodyLarge" color="secondary" style={{ textAlign: "center", marginTop: spacing.sm }}>
            {APP_CONFIG.tagline}
          </Text>
        </Animated.View>
      </View>

      <Animated.View entering={FadeInUp.delay(200).duration(500).springify()} style={{ gap: spacing.md, paddingBottom: spacing["2xl"] }}>
        <Button label="Create Account" onPress={() => router.push("/(auth)/register" as never)} />
        <Button
          label="Login"
          variant="outline"
          onPress={() => router.push("/(auth)/login" as never)}
        />
      </Animated.View>
    </Screen>
  );
}
