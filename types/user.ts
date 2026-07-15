export type PlanTier = "free" | "pro" | "teams";

export interface User {
  id: string;
  fullName: string;
  email: string;
  avatarUrl: string | null;
  bio: string | null;
  headline: string | null;
  planTier: PlanTier;
  readinessScore: number;
  streakDays: number;
  createdAt: string;
  emailVerified: boolean;
}

export interface UserStatistics {
  practiceHours: number;
  averageScore: number;
  completedSessions: number;
  totalQuestions: number;
  cvsCreated: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
  progress: number;
  target: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}
