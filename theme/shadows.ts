import { Platform } from "react-native";

const create = (elevation: number, opacity: number, radius: number, height: number) =>
  Platform.select({
    ios: {
      shadowColor: "#0F172A",
      shadowOpacity: opacity,
      shadowRadius: radius,
      shadowOffset: { width: 0, height },
    },
    android: { elevation },
    default: {
      boxShadow: `0px ${height}px ${radius}px rgba(15, 23, 42, ${opacity})`,
    },
  });

export const shadows = {
  none: {},
  xs: create(1, 0.03, 6, 1),
  sm: create(3, 0.05, 12, 3),
  md: create(6, 0.06, 20, 6),
  lg: create(10, 0.08, 30, 10),
  xl: create(16, 0.1, 40, 16),
} as const;

export type ShadowKey = keyof typeof shadows;
