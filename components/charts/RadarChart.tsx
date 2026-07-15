import React from "react";
import { View } from "react-native";
import Svg, { Circle, Line, Polygon, Text as SvgText } from "react-native-svg";
import { useTheme } from "@theme/ThemeProvider";
import { FeedbackScoreBreakdown } from "@/types";

interface RadarChartProps {
  data: FeedbackScoreBreakdown[];
  size?: number;
}

export function RadarChart({ data, size = 260 }: RadarChartProps) {
  const { colors } = useTheme();
  const center = size / 2;
  const radius = size / 2 - 36;
  const levels = 4;
  const angleStep = (Math.PI * 2) / data.length;

  const pointFor = (index: number, value: number) => {
    const angle = angleStep * index - Math.PI / 2;
    const r = (value / 100) * radius;
    return { x: center + r * Math.cos(angle), y: center + r * Math.sin(angle) };
  };

  const dataPoints = data.map((d, i) => pointFor(i, d.score));
  const polygonPoints = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <View style={{ alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size}>
        {Array.from({ length: levels }).map((_, levelIndex) => {
          const levelRadius = (radius / levels) * (levelIndex + 1);
          const levelPoints = data
            .map((_, i) => {
              const angle = angleStep * i - Math.PI / 2;
              return `${center + levelRadius * Math.cos(angle)},${center + levelRadius * Math.sin(angle)}`;
            })
            .join(" ");
          return (
            <Polygon
              key={levelIndex}
              points={levelPoints}
              fill="none"
              stroke={colors.borderMuted}
              strokeWidth={1}
            />
          );
        })}

        {data.map((_, i) => {
          const angle = angleStep * i - Math.PI / 2;
          return (
            <Line
              key={i}
              x1={center}
              y1={center}
              x2={center + radius * Math.cos(angle)}
              y2={center + radius * Math.sin(angle)}
              stroke={colors.borderMuted}
              strokeWidth={1}
            />
          );
        })}

        <Polygon
          points={polygonPoints}
          fill={colors.primary}
          fillOpacity={0.25}
          stroke={colors.primary}
          strokeWidth={2}
        />

        {dataPoints.map((p, i) => (
          <Circle key={i} cx={p.x} cy={p.y} r={4} fill={colors.primary} />
        ))}

        {data.map((d, i) => {
          const angle = angleStep * i - Math.PI / 2;
          const labelRadius = radius + 22;
          const x = center + labelRadius * Math.cos(angle);
          const y = center + labelRadius * Math.sin(angle);
          return (
            <SvgText
              key={d.label}
              x={x}
              y={y}
              fontSize={11}
              fontFamily="Inter_500Medium"
              fill={colors.textSecondary}
              textAnchor="middle"
            >
              {d.label}
            </SvgText>
          );
        })}
      </Svg>
    </View>
  );
}
