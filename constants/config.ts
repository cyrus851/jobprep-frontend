export const APP_CONFIG = {
  name: "JobPrep",
  tagline: "Land Your Dream Job",
  apiBaseUrl: process.env.EXPO_PUBLIC_API_URL ?? "https://api.jobprep.app/v1",
  useMocks: process.env.EXPO_PUBLIC_USE_MOCKS !== "false",
  mockLatencyMs: 450,
  otpLength: 6,
  otpResendSeconds: 60,
  supportEmail: "support@jobprep.app",
} as const;

export const STORAGE_KEYS = {
  authTokens: "jobprep.auth.tokens",
  onboardingComplete: "jobprep.onboarding.complete",
  themePreference: "jobprep.settings.theme",
} as const;
