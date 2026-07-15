export const fontFamily = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
  extrabold: "Inter_800ExtraBold",
} as const;

export const typography = {
  display: { fontSize: 38, lineHeight: 44, letterSpacing: -0.8, fontFamily: fontFamily.extrabold },
  h1: { fontSize: 30, lineHeight: 37, letterSpacing: -0.5, fontFamily: fontFamily.bold },
  h2: { fontSize: 23, lineHeight: 29, letterSpacing: -0.3, fontFamily: fontFamily.bold },
  h3: { fontSize: 19, lineHeight: 25, letterSpacing: -0.2, fontFamily: fontFamily.semibold },
  bodyLarge: { fontSize: 17, lineHeight: 25, letterSpacing: -0.1, fontFamily: fontFamily.regular },
  body: { fontSize: 15, lineHeight: 22, letterSpacing: -0.1, fontFamily: fontFamily.regular },
  bodyMedium: { fontSize: 15, lineHeight: 22, letterSpacing: -0.1, fontFamily: fontFamily.medium },
  caption: { fontSize: 13, lineHeight: 17, letterSpacing: 0, fontFamily: fontFamily.medium },
  footnote: { fontSize: 12, lineHeight: 16, letterSpacing: 0, fontFamily: fontFamily.regular },
  eyebrow: { fontSize: 11.5, lineHeight: 14, letterSpacing: 0.5, fontFamily: fontFamily.semibold },
  button: { fontSize: 16, lineHeight: 20, letterSpacing: -0.1, fontFamily: fontFamily.semibold },
} as const;

export type TypographyVariant = keyof typeof typography;
