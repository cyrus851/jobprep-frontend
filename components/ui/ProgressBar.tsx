import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useTheme } from "@theme/ThemeProvider";

interface ProgressBarProps {
  progress: number;
  height?: number;
  color?: string;
}

export function ProgressBar({ progress, height = 8, color }: ProgressBarProps) {
  const { colors, radii } = useTheme();
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withTiming(progress, { duration: 500 });
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => ({ width: `${width.value}%` }));

  return (
    <View
      style={{
        height,
        borderRadius: radii.full,
        backgroundColor: colors.borderMuted,
        overflow: "hidden",
      }}
    >
      <Animated.View
        style={[
          animatedStyle,
          { height: "100%", borderRadius: radii.full, backgroundColor: color ?? colors.primary },
        ]}
      />
    </View>
  );
}
