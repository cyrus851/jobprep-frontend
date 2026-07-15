import { create } from "zustand";
import { Achievement, UserStatistics } from "@/types";

interface ProfileState {
  statistics: UserStatistics | null;
  achievements: Achievement[];
  setStatistics: (statistics: UserStatistics) => void;
  setAchievements: (achievements: Achievement[]) => void;
}

export const useProfileStore = create<ProfileState>()((set) => ({
  statistics: null,
  achievements: [],
  setStatistics: (statistics) => set({ statistics }),
  setAchievements: (achievements) => set({ achievements }),
}));
