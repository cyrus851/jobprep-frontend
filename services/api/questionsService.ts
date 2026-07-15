import { apiClient } from "./client";
import { APP_CONFIG } from "@constants/config";
import { mockDelay, mockQuestions } from "@services/mocks";
import { Question, QuestionFilters } from "@/types";

function applyFilters(questions: Question[], filters: Partial<QuestionFilters>): Question[] {
  return questions.filter((q) => {
    if (filters.search && !q.prompt.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.categories?.length && !filters.categories.includes(q.category)) return false;
    if (filters.difficulties?.length && !filters.difficulties.includes(q.difficulty)) return false;
    if (filters.bookmarkedOnly && !q.isBookmarked) return false;
    return true;
  });
}

export const questionsService = {
  async list(filters: Partial<QuestionFilters> = {}): Promise<Question[]> {
    if (APP_CONFIG.useMocks) {
      return mockDelay(applyFilters(mockQuestions, filters));
    }
    const { data } = await apiClient.get<Question[]>("/questions", { params: filters });
    return data;
  },

  async getById(id: string): Promise<Question | undefined> {
    if (APP_CONFIG.useMocks) {
      return mockDelay(mockQuestions.find((q) => q.id === id), 250);
    }
    const { data } = await apiClient.get<Question>(`/questions/${id}`);
    return data;
  },

  async toggleBookmark(id: string): Promise<{ success: boolean }> {
    if (APP_CONFIG.useMocks) return mockDelay({ success: true }, 150);
    const { data } = await apiClient.post(`/questions/${id}/bookmark`);
    return data;
  },
};
