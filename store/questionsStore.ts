import { create } from "zustand";
import { QuestionFilters } from "@/types";

interface QuestionsState {
  filters: QuestionFilters;
  bookmarkedIds: Set<string>;
  setFilters: (patch: Partial<QuestionFilters>) => void;
  resetFilters: () => void;
  toggleBookmark: (questionId: string) => void;
}

const defaultFilters: QuestionFilters = {
  search: "",
  categories: [],
  difficulties: [],
  tags: [],
  bookmarkedOnly: false,
};

export const useQuestionsStore = create<QuestionsState>()((set, get) => ({
  filters: defaultFilters,
  bookmarkedIds: new Set(),
  setFilters: (patch) => set({ filters: { ...get().filters, ...patch } }),
  resetFilters: () => set({ filters: defaultFilters }),
  toggleBookmark: (questionId) => {
    const next = new Set(get().bookmarkedIds);
    if (next.has(questionId)) next.delete(questionId);
    else next.add(questionId);
    set({ bookmarkedIds: next });
  },
}));
