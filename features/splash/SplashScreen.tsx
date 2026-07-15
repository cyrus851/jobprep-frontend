import React, { useEffect } from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { Sparkles } from "lucide-react-native";
import { Text } from "@components/ui/Text";
import { useAuthStore } from "@store/authStore";
import { ROUTES } from "@constants/routes";
import { APP_CONFIG } from "@constants/config";

export function SplashScreen() {
  const logoScale = useSharedValue(0.6);
  const logoOpacity = useSharedValue(0);
  const taglineOpacity = useSharedValue(0);
  const dotsProgress = useSharedValue(0);

  const status = useAuthStore((s) => s.status);
  const hasOnboarded = useAuthStore((s) => s.hasOnboarded);

  useEffect(() => {
    logoScale.value = withTiming(1, { duration: 700, easing: Easing.out(Easing.back(1.4)) });
    logoOpacity.value = withTiming(1, { duration: 500 });
    taglineOpacity.value = withDelay(300, withTiming(1, { duration: 500 }));
    dotsProgress.value = withRepeat(
      withSequence(withTiming(1, { duration: 500 }), withTiming(0, { duration: 500 })),
      -1,
      true,
    );
  }, []);

  useEffect(() => {
    if (status === "idle" || status === "loading") return;

    const timeout = setTimeout(() => {
      if (status === "authenticated") {
        router.replace(ROUTES.home as never);
      } else if (!hasOnboarded) {
        router.replace(ROUTES.onboarding as never);
      } else {
        router.replace(ROUTES.authWelcome as never);
      }
    }, 900);

    return () => clearTimeout(timeout);
  }, [status, hasOnboarded]);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));
  const taglineStyle = useAnimatedStyle(() => ({ opacity: taglineOpacity.value }));
  const dotsStyle = useAnimatedStyle(() => ({ opacity: 0.4 + dotsProgress.value * 0.6 }));

  return (
    <LinearGradient
      colors={["#4338CA", "#4F46E5", "#7C3AED"]}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
    >
      <Animated.View
        style={[
          logoStyle,
          {
            width: 100,
            height: 100,
            borderRadius: 30,
            backgroundColor: "rgba(255,255,255,0.14)",
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.22)",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 28,
          },
        ]}
      >
        <Sparkles size={42} color="#FFFFFF" strokeWidth={1.75} />
      </Animated.View>
      <Text variant="display" style={{ color: "#FFFFFF" }}>
        {APP_CONFIG.name}
      </Text>
      <Animated.View style={taglineStyle}>
        <Text variant="bodyLarge" style={{ color: "rgba(255,255,255,0.82)", marginTop: 10 }}>
          {APP_CONFIG.tagline}
        </Text>
      </Animated.View>
      <View style={{ position: "absolute", bottom: 72 }}>
        <Animated.View style={dotsStyle}>
          <Text variant="footnote" style={{ color: "rgba(255,255,255,0.7)" }}>
            Loading your experience…
          </Text>
        </Animated.View>
      </View>
    </LinearGradient>
  );
}
