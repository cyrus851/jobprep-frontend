import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notificationsService } from "@services/api";
import { queryKeys } from "@config/queryClient";
import { useNotificationsStore } from "@store/notificationsStore";

export function useNotifications() {
  const setNotifications = useNotificationsStore((s) => s.setNotifications);
  return useQuery({
    queryKey: queryKeys.notifications(),
    queryFn: async () => {
      const notifications = await notificationsService.list();
      setNotifications(notifications);
      return notifications;
    },
  });
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient();
  const markAllRead = useNotificationsStore((s) => s.markAllRead);
  return useMutation({
    mutationFn: () => notificationsService.markAllRead(),
    onSuccess: () => {
      markAllRead();
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications() });
    },
  });
}
