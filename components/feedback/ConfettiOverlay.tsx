import React, { useEffect } from "react";
import { Dimensions, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const COLORS = ["#4F46E5", "#7C3AED", "#8B5CF6", "#16A34A", "#F59E0B"];
const PIECE_COUNT = 24;

function ConfettiPiece({ index }: { index: number }) {
  const translateY = useSharedValue(-20);
  const translateX = useSharedValue(0);
  const rotate = useSharedValue(0);
  const opacity = useSharedValue(1);

  const startX = Math.random() * SCREEN_WIDTH;
  const color = COLORS[index % COLORS.length];
  const size = 6 + Math.random() * 6;
  const drift = (Math.random() - 0.5) * 120;
  const delay = Math.random() * 250;
  const duration = 1400 + Math.random() * 900;

  useEffect(() => {
    translateY.value = withDelay(delay, withTiming(700 + Math.random() * 200, { duration, easing: Easing.out(Easing.quad) }));
    translateX.value = withDelay(delay, withTiming(drift, { duration }));
    rotate.value = withDelay(delay, withTiming(360 * (Math.random() > 0.5 ? 1 : -1), { duration }));
    opacity.value = withDelay(delay + duration - 300, withTiming(0, { duration: 300 }));
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: startX,
          top: 0,
          width: size,
          height: size * 1.6,
          backgroundColor: color,
          borderRadius: 2,
        },
        style,
      ]}
    />
  );
}

export function ConfettiOverlay({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <View pointerEvents="none" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
      {Array.from({ length: PIECE_COUNT }).map((_, i) => (
        <ConfettiPiece key={i} index={i} />
      ))}
    </View>
  );
}
