import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { AuthTokens, User } from "@/types";
import { clearAuthTokens, readAuthTokens, saveAuthTokens } from "@config/secureStorage";
import { zustandAsyncStorage } from "@config/storage";

interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  status: "idle" | "loading" | "authenticated" | "unauthenticated";
  hasOnboarded: boolean;
  setOnboarded: () => void;
  hydrate: () => Promise<void>;
  signIn: (user: User, tokens: AuthTokens) => Promise<void>;
  signOut: () => Promise<void>;
  updateUser: (patch: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      tokens: null,
      status: "idle",
      hasOnboarded: false,

      setOnboarded: () => set({ hasOnboarded: true }),

      hydrate: async () => {
        set({ status: "loading" });
        const tokens = await readAuthTokens();
        if (tokens && tokens.expiresAt > Date.now()) {
          set({ tokens, status: "authenticated" });
        } else {
          set({ status: "unauthenticated" });
        }
      },

      signIn: async (user, tokens) => {
        await saveAuthTokens(tokens);
        set({ user, tokens, status: "authenticated" });
      },

      signOut: async () => {
        await clearAuthTokens();
        set({ user: null, tokens: null, status: "unauthenticated" });
      },

      updateUser: (patch) => {
        const current = get().user;
        if (!current) return;
        set({ user: { ...current, ...patch } });
      },
    }),
    {
      name: "jobprep.auth",
      storage: createJSONStorage(() => zustandAsyncStorage),
      partialize: (state) => ({ hasOnboarded: state.hasOnboarded }),
    },
  ),
);
