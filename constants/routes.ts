export const ROUTES = {
  onboarding: "/(onboarding)",
  authWelcome: "/(auth)/welcome",
  login: "/(auth)/login",
  register: "/(auth)/register",
  verifyEmail: "/(auth)/verify-email",
  forgotPassword: "/(auth)/forgot-password",
  resetPassword: "/(auth)/reset-password",
  home: "/(tabs)/home",
  practiceTab: "/(tabs)/practice",
  cvTab: "/(tabs)/cv",
  historyTab: "/(tabs)/history",
  profileTab: "/(tabs)/profile",
} as const;
