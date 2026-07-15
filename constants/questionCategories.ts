import { QuestionCategory, QuestionDifficulty } from "@/types";

export const QUESTION_CATEGORIES: { id: QuestionCategory; label: string; icon: string }[] = [
  { id: "behavioral", label: "Behavioral", icon: "MessageCircle" },
  { id: "technical", label: "Technical", icon: "Code2" },
  { id: "system-design", label: "System Design", icon: "Network" },
  { id: "leadership", label: "Leadership", icon: "Users" },
  { id: "product", label: "Product", icon: "Lightbulb" },
  { id: "hr-general", label: "HR & General", icon: "Briefcase" },
];

export const QUESTION_DIFFICULTIES: { id: QuestionDifficulty; label: string }[] = [
  { id: "beginner", label: "Beginner" },
  { id: "intermediate", label: "Intermediate" },
  { id: "advanced", label: "Advanced" },
];

export const QUESTION_COUNT_OPTIONS = [5, 10, 15, 20] as const;
