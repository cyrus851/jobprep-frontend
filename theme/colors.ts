export const palette = {
  primary: {
    50: "#EEF2FF",
    100: "#E0E7FF",
    200: "#C7D2FE",
    300: "#A5B4FC",
    400: "#818CF8",
    500: "#6366F1",
    600: "#4F46E5",
    700: "#4338CA",
    800: "#3730A3",
    900: "#312E81",
  },
  secondary: {
    50: "#F5F3FF",
    100: "#EDE9FE",
    200: "#DDD6FE",
    300: "#C4B5FD",
    400: "#A78BFA",
    500: "#8B5CF6",
    600: "#7C3AED",
    700: "#6D28D9",
    800: "#5B21B6",
    900: "#4C1D95",
  },
  slate: {
    50: "#F8FAFC",
    100: "#F1F5F9",
    200: "#E2E8F0",
    300: "#CBD5E1",
    400: "#94A3B8",
    500: "#64748B",
    600: "#475569",
    700: "#334155",
    800: "#1E293B",
    900: "#0F172A",
    950: "#0B1120",
  },
  success: { DEFAULT: "#16A34A", light: "#DCFCE7", dark: "#052E16" },
  warning: { DEFAULT: "#F59E0B", light: "#FEF3C7", dark: "#451A03" },
  error: { DEFAULT: "#DC2626", light: "#FEE2E2", dark: "#450A0A" },
  white: "#FFFFFF",
  black: "#000000",
} as const;

export interface ThemeColors {
  primary: string;
  primaryMuted: string;
  secondary: string;
  secondaryMuted: string;
  accent: string;
  background: string;
  surface: string;
  surfaceElevated: string;
  /** Subtle tonal fill for inputs/search bars — no visible stroke needed on top of it. */
  fill: string;
  success: string;
  successMuted: string;
  warning: string;
  warningMuted: string;
  error: string;
  errorMuted: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string;
  border: string;
  borderMuted: string;
  /** Near-invisible 1px separator, for hairlines drawn over a surface (iOS-style). */
  hairline: string;
  overlay: string;
}

export const lightColors: ThemeColors = {
  primary: palette.primary[600],
  primaryMuted: palette.primary[50],
  secondary: palette.secondary[600],
  secondaryMuted: palette.secondary[50],
  accent: palette.secondary[500],
  background: palette.slate[50],
  surface: palette.white,
  surfaceElevated: palette.white,
  fill: "rgba(15, 23, 42, 0.045)",
  success: palette.success.DEFAULT,
  successMuted: palette.success.light,
  warning: palette.warning.DEFAULT,
  warningMuted: palette.warning.light,
  error: palette.error.DEFAULT,
  errorMuted: palette.error.light,
  text: palette.slate[900],
  textSecondary: palette.slate[500],
  textTertiary: palette.slate[400],
  textInverse: palette.white,
  border: palette.slate[200],
  borderMuted: palette.slate[100],
  hairline: "rgba(15, 23, 42, 0.08)",
  overlay: "rgba(15, 23, 42, 0.5)",
};

export const darkColors: ThemeColors = {
  primary: palette.primary[400],
  primaryMuted: "rgba(129, 140, 248, 0.16)",
  secondary: palette.secondary[400],
  secondaryMuted: "rgba(167, 139, 250, 0.16)",
  accent: palette.secondary[400],
  background: palette.slate[950],
  surface: palette.slate[900],
  surfaceElevated: palette.slate[800],
  fill: "rgba(255, 255, 255, 0.06)",
  success: "#4ADE80",
  successMuted: "rgba(74, 222, 128, 0.16)",
  warning: "#FBBF24",
  warningMuted: "rgba(251, 191, 36, 0.16)",
  error: "#F87171",
  errorMuted: "rgba(248, 113, 113, 0.16)",
  text: palette.slate[100],
  textSecondary: palette.slate[400],
  textTertiary: palette.slate[500],
  textInverse: palette.slate[900],
  border: palette.slate[800],
  borderMuted: palette.slate[900],
  hairline: "rgba(255, 255, 255, 0.09)",
  overlay: "rgba(0, 0, 0, 0.6)",
};
