import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandAsyncStorage } from "@config/storage";

export type ThemePreference = "system" | "light" | "dark";

interface SettingsState {
  themePreference: ThemePreference;
  notificationsEnabled: boolean;
  practiceRemindersEnabled: boolean;
  biometricLockEnabled: boolean;
  reduceMotion: boolean;
  setThemePreference: (preference: ThemePreference) => void;
  toggleNotifications: (enabled: boolean) => void;
  togglePracticeReminders: (enabled: boolean) => void;
  toggleBiometricLock: (enabled: boolean) => void;
  toggleReduceMotion: (enabled: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      themePreference: "system",
      notificationsEnabled: true,
      practiceRemindersEnabled: true,
      biometricLockEnabled: false,
      reduceMotion: false,
      setThemePreference: (themePreference) => set({ themePreference }),
      toggleNotifications: (notificationsEnabled) => set({ notificationsEnabled }),
      togglePracticeReminders: (practiceRemindersEnabled) => set({ practiceRemindersEnabled }),
      toggleBiometricLock: (biometricLockEnabled) => set({ biometricLockEnabled }),
      toggleReduceMotion: (reduceMotion) => set({ reduceMotion }),
    }),
    {
      name: "jobprep.settings",
      storage: createJSONStorage(() => zustandAsyncStorage),
    },
  ),
);
