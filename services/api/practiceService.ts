import { apiClient } from "./client";
import { APP_CONFIG } from "@constants/config";
import { mockDelay, mockFeedbacks, mockQuestions, mockSessions } from "@services/mocks";
import { generateId } from "@utils/id";
import { PracticeSession, PracticeSetup, SessionFeedback } from "@/types";

export const practiceService = {
  async createSession(setup: PracticeSetup): Promise<PracticeSession> {
    if (APP_CONFIG.useMocks) {
      const pool = mockQuestions.filter(
        (q) => setup.category === "all" || q.category === setup.category,
      );
      const questionIds = pool.slice(0, setup.questionCount).map((q) => q.id);
      const session: PracticeSession = {
        id: generateId("session"),
        setup,
        status: "in-progress",
        questionIds: questionIds.length ? questionIds : mockQuestions.slice(0, setup.questionCount).map((q) => q.id),
        answers: [],
        currentIndex: 0,
        startedAt: new Date().toISOString(),
        completedAt: null,
        feedbackId: null,
      };
      return mockDelay(session, 350);
    }
    const { data } = await apiClient.post<PracticeSession>("/practice/sessions", setup);
    return data;
  },

  async submitSession(session: PracticeSession): Promise<SessionFeedback> {
    if (APP_CONFIG.useMocks) {
      const feedback: SessionFeedback = {
        id: generateId("feedback"),
        sessionId: session.id,
        overallScore: Math.round(65 + Math.random() * 30),
        strengths: ["Clear structure", "Good pacing", "Relevant examples"],
        weaknesses: ["Could be more concise", "Add more quantified results"],
        suggestions: ["Practice the STAR method", "Time-box each answer to 90 seconds"],
        radar: [
          { label: "Clarity", score: Math.round(60 + Math.random() * 35) },
          { label: "Confidence", score: Math.round(60 + Math.random() * 35) },
          { label: "Structure", score: Math.round(60 + Math.random() * 35) },
          { label: "Relevance", score: Math.round(60 + Math.random() * 35) },
          { label: "Conciseness", score: Math.round(60 + Math.random() * 35) },
        ],
        createdAt: new Date().toISOString(),
      };
      return mockDelay(feedback, 1400);
    }
    const { data } = await apiClient.post<SessionFeedback>(
      `/practice/sessions/${session.id}/submit`,
      session,
    );
    return data;
  },

  async listHistory(): Promise<PracticeSession[]> {
    if (APP_CONFIG.useMocks) return mockDelay(mockSessions);
    const { data } = await apiClient.get<PracticeSession[]>("/practice/sessions");
    return data;
  },

  async getFeedback(feedbackId: string): Promise<SessionFeedback | undefined> {
    if (APP_CONFIG.useMocks) {
      return mockDelay(mockFeedbacks.find((f) => f.id === feedbackId), 250);
    }
    const { data } = await apiClient.get<SessionFeedback>(`/practice/feedback/${feedbackId}`);
    return data;
  },

  async deleteSession(sessionId: string): Promise<{ success: boolean }> {
    if (APP_CONFIG.useMocks) return mockDelay({ success: true }, 200);
    const { data } = await apiClient.delete(`/practice/sessions/${sessionId}`);
    return data;
  },
};
