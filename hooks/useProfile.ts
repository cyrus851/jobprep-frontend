import { useMutation, useQuery } from "@tanstack/react-query";
import { profileService } from "@services/api";
import { queryKeys } from "@config/queryClient";
import { useAuthStore } from "@store/authStore";
import { User } from "@/types";

export function useStatistics() {
  return useQuery({
    queryKey: queryKeys.statistics(),
    queryFn: () => profileService.getStatistics(),
  });
}

export function useAchievements() {
  return useQuery({
    queryKey: queryKeys.achievements(),
    queryFn: () => profileService.getAchievements(),
  });
}

export function useUpdateProfile() {
  const updateUser = useAuthStore((s) => s.updateUser);
  return useMutation({
    mutationFn: (patch: Partial<User>) => profileService.updateProfile(patch),
    onSuccess: (updated) => updateUser(updated),
  });
}

export function useDeleteAccount() {
  const signOut = useAuthStore((s) => s.signOut);
  return useMutation({
    mutationFn: () => profileService.deleteAccount(),
    onSuccess: () => signOut(),
  });
}
