import { create } from "zustand";
import { AnswerRecord, PracticeSession, PracticeSetup } from "@/types";

interface PracticeState {
  activeSession: PracticeSession | null;
  isPaused: boolean;
  startSession: (session: PracticeSession) => void;
  recordAnswer: (answer: AnswerRecord) => void;
  goToNext: () => void;
  goToPrevious: () => void;
  pauseSession: () => void;
  resumeSession: () => void;
  completeSession: () => void;
  clearSession: () => void;
  lastSetup: PracticeSetup | null;
  setLastSetup: (setup: PracticeSetup) => void;
}

export const usePracticeStore = create<PracticeState>()((set, get) => ({
  activeSession: null,
  isPaused: false,
  lastSetup: null,

  setLastSetup: (setup) => set({ lastSetup: setup }),

  startSession: (session) => set({ activeSession: session, isPaused: false }),

  recordAnswer: (answer) => {
    const session = get().activeSession;
    if (!session) return;
    const answers = [...session.answers];
    answers[session.currentIndex] = answer;
    set({ activeSession: { ...session, answers } });
  },

  goToNext: () => {
    const session = get().activeSession;
    if (!session) return;
    const currentIndex = Math.min(session.currentIndex + 1, session.questionIds.length - 1);
    set({ activeSession: { ...session, currentIndex } });
  },

  goToPrevious: () => {
    const session = get().activeSession;
    if (!session) return;
    const currentIndex = Math.max(session.currentIndex - 1, 0);
    set({ activeSession: { ...session, currentIndex } });
  },

  pauseSession: () => set({ isPaused: true }),
  resumeSession: () => set({ isPaused: false }),

  completeSession: () => {
    const session = get().activeSession;
    if (!session) return;
    set({
      activeSession: { ...session, status: "completed", completedAt: new Date().toISOString() },
    });
  },

  clearSession: () => set({ activeSession: null, isPaused: false }),
}));
