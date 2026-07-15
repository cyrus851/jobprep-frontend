import React, { useRef, useState } from "react";
import { Dimensions, Pressable, View } from "react-native";
import { router } from "expo-router";
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "@components/ui/Text";
import { Button } from "@components/ui/Button";
import { useAuthStore } from "@store/authStore";
import { ROUTES } from "@constants/routes";
import { ONBOARDING_PAGES } from "./onboardingContent";
import { OnboardingPageView } from "./OnboardingPageView";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

function Dot({ index, scrollX }: { index: number; scrollX: SharedValue<number> }) {
  const { colors } = useTheme();
  const style = useAnimatedStyle(() => {
    const inputRange = [(index - 1) * SCREEN_WIDTH, index * SCREEN_WIDTH, (index + 1) * SCREEN_WIDTH];
    const width = interpolate(scrollX.value, inputRange, [8, 24, 8], "clamp");
    const opacity = interpolate(scrollX.value, inputRange, [0.3, 1, 0.3], "clamp");
    return { width, opacity };
  });

  return (
    <Animated.View
      style={[
        style,
        { height: 8, borderRadius: 4, backgroundColor: colors.primary, marginHorizontal: 4 },
      ]}
    />
  );
}

export function OnboardingScreen() {
  const { colors, spacing } = useTheme();
  const scrollRef = useRef<Animated.ScrollView>(null);
  const scrollX = useSharedValue(0);
  const [pageIndex, setPageIndex] = useState(0);
  const setOnboarded = useAuthStore((s) => s.setOnboarded);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const goToPage = (index: number) => {
    scrollRef.current?.scrollTo({ x: index * SCREEN_WIDTH, animated: true });
    setPageIndex(index);
  };

  const finishOnboarding = () => {
    setOnboarded();
    router.replace(ROUTES.authWelcome as never);
  };

  const isLastPage = pageIndex === ONBOARDING_PAGES.length - 1;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, paddingTop: spacing["4xl"] }}>
      <View style={{ flexDirection: "row", justifyContent: "flex-end", paddingHorizontal: spacing["2xl"] }}>
        {!isLastPage ? (
          <Pressable onPress={finishOnboarding} hitSlop={12}>
            <Text variant="bodyMedium" color="secondary">
              Skip
            </Text>
          </Pressable>
        ) : null}
      </View>

      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
          setPageIndex(index);
        }}
        style={{ flex: 1 }}
      >
        {ONBOARDING_PAGES.map((page) => (
          <View key={page.key} style={{ width: SCREEN_WIDTH, alignItems: "center", justifyContent: "center" }}>
            <OnboardingPageView page={page} />
          </View>
        ))}
      </Animated.ScrollView>

      <View style={{ flexDirection: "row", justifyContent: "center", marginBottom: spacing["2xl"] }}>
        {ONBOARDING_PAGES.map((_, index) => (
          <Dot key={index} index={index} scrollX={scrollX} />
        ))}
      </View>

      <View style={{ flexDirection: "row", gap: spacing.md, paddingHorizontal: spacing["2xl"], paddingBottom: spacing["2xl"] }}>
        {pageIndex > 0 ? (
          <Button label="Back" variant="outline" onPress={() => goToPage(pageIndex - 1)} style={{ flex: 1 }} />
        ) : null}
        <Button
          label={isLastPage ? "Get Started" : "Next"}
          onPress={() => (isLastPage ? finishOnboarding() : goToPage(pageIndex + 1))}
          style={{ flex: 1 }}
        />
      </View>
    </View>
  );
}
