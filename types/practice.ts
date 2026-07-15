import { QuestionCategory, QuestionDifficulty } from "./question";

export type SessionStatus = "in-progress" | "paused" | "completed" | "abandoned";
export type AnswerMode = "voice" | "text";

export interface PracticeSetup {
  category: QuestionCategory | "all";
  difficulty: QuestionDifficulty | "all";
  questionCount: number;
  estimatedMinutes: number;
}

export interface AnswerRecord {
  questionId: string;
  mode: AnswerMode;
  transcript: string;
  audioUri: string | null;
  durationSeconds: number;
  skipped: boolean;
}

export interface PracticeSession {
  id: string;
  setup: PracticeSetup;
  status: SessionStatus;
  questionIds: string[];
  answers: AnswerRecord[];
  currentIndex: number;
  startedAt: string;
  completedAt: string | null;
  feedbackId: string | null;
}

export interface FeedbackScoreBreakdown {
  label: string;
  score: number;
}

export interface SessionFeedback {
  id: string;
  sessionId: string;
  overallScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  radar: FeedbackScoreBreakdown[];
  createdAt: string;
}
