import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { practiceService } from "@services/api";
import { queryKeys } from "@config/queryClient";
import { usePracticeStore } from "@store/practiceStore";
import { PracticeSession, PracticeSetup } from "@/types";

export function useStartPracticeSession() {
  const startSession = usePracticeStore((s) => s.startSession);
  return useMutation({
    mutationFn: (setup: PracticeSetup) => practiceService.createSession(setup),
    onSuccess: (session) => startSession(session),
  });
}

export function useSubmitPracticeSession() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (session: PracticeSession) => practiceService.submitSession(session),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.practiceHistory() }),
  });
}

export function usePracticeHistory() {
  return useQuery({
    queryKey: queryKeys.practiceHistory(),
    queryFn: () => practiceService.listHistory(),
  });
}

export function useSessionFeedback(feedbackId: string | null) {
  return useQuery({
    queryKey: queryKeys.feedback(feedbackId ?? ""),
    queryFn: () => practiceService.getFeedback(feedbackId as string),
    enabled: !!feedbackId,
  });
}

export function useDeleteSession() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (sessionId: string) => practiceService.deleteSession(sessionId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.practiceHistory() }),
  });
}
