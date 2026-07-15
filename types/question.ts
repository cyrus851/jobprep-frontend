export type QuestionDifficulty = "beginner" | "intermediate" | "advanced";

export type QuestionCategory =
  | "behavioral"
  | "technical"
  | "system-design"
  | "leadership"
  | "product"
  | "hr-general";

export interface Question {
  id: string;
  prompt: string;
  category: QuestionCategory;
  difficulty: QuestionDifficulty;
  tags: string[];
  hints: string[];
  modelAnswer: string;
  estimatedSeconds: number;
  isBookmarked: boolean;
  relatedQuestionIds: string[];
}

export interface QuestionFilters {
  search: string;
  categories: QuestionCategory[];
  difficulties: QuestionDifficulty[];
  tags: string[];
  bookmarkedOnly: boolean;
}
