import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});

export const queryKeys = {
  questions: (filters?: unknown) => ["questions", filters] as const,
  question: (id: string) => ["questions", id] as const,
  practiceHistory: () => ["practice", "history"] as const,
  feedback: (id: string) => ["practice", "feedback", id] as const,
  statistics: () => ["profile", "statistics"] as const,
  achievements: () => ["profile", "achievements"] as const,
  notifications: () => ["notifications"] as const,
  cvDrafts: () => ["cv", "drafts"] as const,
};
