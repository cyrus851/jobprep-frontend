import { Achievement, AuthTokens, User, UserStatistics } from "@/types";

export const mockUser: User = {
  id: "user_1",
  fullName: "Alex Johnson",
  email: "alex.johnson@example.com",
  avatarUrl: null,
  bio: "Frontend engineer transitioning into full-stack roles.",
  headline: "Aspiring Full-Stack Developer",
  planTier: "free",
  readinessScore: 68,
  streakDays: 5,
  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 40).toISOString(),
  emailVerified: true,
};

export function createMockTokens(): AuthTokens {
  return {
    accessToken: `mock_access_${Date.now()}`,
    refreshToken: `mock_refresh_${Date.now()}`,
    expiresAt: Date.now() + 1000 * 60 * 60 * 24 * 7,
  };
}

export const mockStatistics: UserStatistics = {
  practiceHours: 12.5,
  averageScore: 76,
  completedSessions: 18,
  totalQuestions: 142,
  cvsCreated: 2,
};

export const mockAchievements: Achievement[] = [
  {
    id: "ach_1",
    title: "First Steps",
    description: "Complete your first practice session",
    icon: "Footprints",
    unlockedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
    progress: 1,
    target: 1,
  },
  {
    id: "ach_2",
    title: "On a Roll",
    description: "Maintain a 5-day practice streak",
    icon: "Flame",
    unlockedAt: new Date().toISOString(),
    progress: 5,
    target: 5,
  },
  {
    id: "ach_3",
    title: "CV Master",
    description: "Create 3 different CVs",
    icon: "FileText",
    unlockedAt: null,
    progress: 2,
    target: 3,
  },
  {
    id: "ach_4",
    title: "Century Club",
    description: "Answer 100 practice questions",
    icon: "Trophy",
    unlockedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    progress: 100,
    target: 100,
  },
  {
    id: "ach_5",
    title: "Perfectionist",
    description: "Score above 90 in a session",
    icon: "Star",
    unlockedAt: null,
    progress: 76,
    target: 90,
  },
];
