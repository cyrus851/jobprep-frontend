import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { questionsService } from "@services/api";
import { queryKeys } from "@config/queryClient";
import { QuestionFilters } from "@/types";

export function useQuestions(filters: Partial<QuestionFilters> = {}) {
  return useQuery({
    queryKey: queryKeys.questions(filters),
    queryFn: () => questionsService.list(filters),
  });
}

export function useQuestion(id: string) {
  return useQuery({
    queryKey: queryKeys.question(id),
    queryFn: () => questionsService.getById(id),
    enabled: !!id,
  });
}

export function useToggleBookmark() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => questionsService.toggleBookmark(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["questions"] }),
  });
}
