import { PracticeSession, SessionFeedback } from "@/types";
import { mockQuestions } from "./mockQuestions";

function daysAgo(days: number): string {
  return new Date(Date.now() - 1000 * 60 * 60 * 24 * days).toISOString();
}

export const mockSessions: PracticeSession[] = [
  {
    id: "session_1",
    setup: { category: "behavioral", difficulty: "intermediate", questionCount: 5, estimatedMinutes: 12 },
    status: "completed",
    questionIds: mockQuestions.slice(0, 5).map((q) => q.id),
    answers: [],
    currentIndex: 4,
    startedAt: daysAgo(1),
    completedAt: daysAgo(1),
    feedbackId: "feedback_1",
  },
  {
    id: "session_2",
    setup: { category: "technical", difficulty: "advanced", questionCount: 8, estimatedMinutes: 20 },
    status: "completed",
    questionIds: mockQuestions.slice(2, 10).map((q) => q.id),
    answers: [],
    currentIndex: 7,
    startedAt: daysAgo(3),
    completedAt: daysAgo(3),
    feedbackId: "feedback_2",
  },
  {
    id: "session_3",
    setup: { category: "system-design", difficulty: "advanced", questionCount: 3, estimatedMinutes: 15 },
    status: "completed",
    questionIds: mockQuestions.slice(5, 8).map((q) => q.id),
    answers: [],
    currentIndex: 2,
    startedAt: daysAgo(6),
    completedAt: daysAgo(6),
    feedbackId: "feedback_3",
  },
  {
    id: "session_4",
    setup: { category: "hr-general", difficulty: "beginner", questionCount: 5, estimatedMinutes: 10 },
    status: "completed",
    questionIds: mockQuestions.slice(12, 15).map((q) => q.id),
    answers: [],
    currentIndex: 2,
    startedAt: daysAgo(10),
    completedAt: daysAgo(10),
    feedbackId: "feedback_4",
  },
];

export const mockFeedbacks: SessionFeedback[] = [
  {
    id: "feedback_1",
    sessionId: "session_1",
    overallScore: 82,
    strengths: ["Clear structure using STAR method", "Confident delivery", "Good pacing"],
    weaknesses: ["Could quantify results more", "Slight rambling on question 3"],
    suggestions: ["Practice concise closings", "Add specific metrics to outcomes"],
    radar: [
      { label: "Clarity", score: 85 },
      { label: "Confidence", score: 80 },
      { label: "Structure", score: 88 },
      { label: "Relevance", score: 78 },
      { label: "Conciseness", score: 72 },
    ],
    createdAt: daysAgo(1),
  },
  {
    id: "feedback_2",
    sessionId: "session_2",
    overallScore: 74,
    strengths: ["Strong technical depth", "Good use of examples"],
    weaknesses: ["Missed edge cases", "Explanation ran long"],
    suggestions: ["Time-box each answer to 90s", "Practice whiteboard-style explanations"],
    radar: [
      { label: "Clarity", score: 70 },
      { label: "Confidence", score: 75 },
      { label: "Structure", score: 68 },
      { label: "Relevance", score: 82 },
      { label: "Conciseness", score: 65 },
    ],
    createdAt: daysAgo(3),
  },
  {
    id: "feedback_3",
    sessionId: "session_3",
    overallScore: 88,
    strengths: ["Excellent trade-off discussion", "Structured approach"],
    weaknesses: ["Could clarify assumptions earlier"],
    suggestions: ["State assumptions before diving in"],
    radar: [
      { label: "Clarity", score: 90 },
      { label: "Confidence", score: 85 },
      { label: "Structure", score: 92 },
      { label: "Relevance", score: 87 },
      { label: "Conciseness", score: 80 },
    ],
    createdAt: daysAgo(6),
  },
  {
    id: "feedback_4",
    sessionId: "session_4",
    overallScore: 65,
    strengths: ["Authentic tone"],
    weaknesses: ["Generic answers", "Lacked specific examples"],
    suggestions: ["Prepare 3-4 personal stories in advance", "Research the company more"],
    radar: [
      { label: "Clarity", score: 68 },
      { label: "Confidence", score: 60 },
      { label: "Structure", score: 62 },
      { label: "Relevance", score: 70 },
      { label: "Conciseness", score: 66 },
    ],
    createdAt: daysAgo(10),
  },
];
