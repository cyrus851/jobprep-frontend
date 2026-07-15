import React from "react";
import { View } from "react-native";
import Svg, { Circle, Line, Path } from "react-native-svg";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "@components/ui/Text";

interface TimelinePoint {
  label: string;
  score: number;
}

interface ImprovementTimelineProps {
  points: TimelinePoint[];
  width?: number;
  height?: number;
}

export function ImprovementTimeline({ points, width = 320, height = 140 }: ImprovementTimelineProps) {
  const { colors } = useTheme();
  const paddingX = 16;
  const paddingY = 16;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  const stepX = points.length > 1 ? chartWidth / (points.length - 1) : 0;
  const coords = points.map((p, i) => ({
    x: paddingX + stepX * i,
    y: paddingY + chartHeight - (p.score / 100) * chartHeight,
    ...p,
  }));

  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");

  return (
    <View>
      <Svg width={width} height={height}>
        {[0, 0.5, 1].map((fraction) => (
          <Line
            key={fraction}
            x1={paddingX}
            x2={width - paddingX}
            y1={paddingY + chartHeight * fraction}
            y2={paddingY + chartHeight * fraction}
            stroke={colors.borderMuted}
            strokeWidth={1}
          />
        ))}
        <Path d={linePath} stroke={colors.primary} strokeWidth={3} fill="none" strokeLinecap="round" />
        {coords.map((c) => (
          <Circle key={c.label} cx={c.x} cy={c.y} r={4} fill={colors.primary} />
        ))}
      </Svg>
      <View style={{ flexDirection: "row", justifyContent: "space-between", paddingHorizontal: paddingX }}>
        {points.map((p) => (
          <Text key={p.label} variant="caption" color="secondary">
            {p.label}
          </Text>
        ))}
      </View>
    </View>
  );
}
