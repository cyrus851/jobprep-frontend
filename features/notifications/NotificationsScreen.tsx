import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import {
  Award,
  Bell,
  BellOff,
  Crown,
  MessageSquareText,
  X,
} from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Card } from "@components/ui/Card";
import { EmptyState } from "@components/ui/EmptyState";
import { useTheme } from "@theme/ThemeProvider";
import { useMarkAllNotificationsRead, useNotifications } from "@hooks/useNotifications";
import { formatRelativeDate } from "@utils/formatters";
import { AppNotification, NotificationType } from "@/types";

const ICONS: Record<NotificationType, React.ComponentType<{ size?: number; color?: string }>> = {
  "practice-reminder": MessageSquareText,
  "session-completed": Award,
  achievement: Award,
  "premium-update": Crown,
  "system-message": Bell,
};

export function NotificationsScreen() {
  const { colors, spacing, radii } = useTheme();
  const { data: notifications, isLoading } = useNotifications();
  const { mutate: markAllRead } = useMarkAllNotificationsRead();

  return (
    <Screen edges={["top", "bottom"]}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: spacing.md, marginBottom: spacing.xl }}>
        <Text variant="h2">Notifications</Text>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <X size={22} color={colors.text} />
        </Pressable>
      </View>

      {notifications && notifications.length > 0 ? (
        <Pressable onPress={() => markAllRead()} style={{ alignSelf: "flex-end", marginBottom: spacing.md }}>
          <Text variant="caption" color="primary" style={{ fontFamily: "Inter_600SemiBold" }}>
            Mark all as read
          </Text>
        </Pressable>
      ) : null}

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
        {!isLoading && (!notifications || notifications.length === 0) ? (
          <EmptyState icon={BellOff} title="No notifications" description="You're all caught up!" />
        ) : (
          <View style={{ gap: spacing.md }}>
            {(notifications ?? []).map((notification: AppNotification) => {
              const Icon = ICONS[notification.type];
              return (
                <Card key={notification.id} shadow="xs" style={{ flexDirection: "row", gap: spacing.md, opacity: notification.read ? 0.6 : 1 }}>
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: radii.sm,
                      backgroundColor: colors.primaryMuted,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={18} color={colors.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text variant="bodyMedium">{notification.title}</Text>
                    <Text variant="caption" color="secondary" style={{ marginTop: 2 }}>
                      {notification.body}
                    </Text>
                    <Text variant="caption" color="secondary" style={{ marginTop: 4 }}>
                      {formatRelativeDate(notification.createdAt)}
                    </Text>
                  </View>
                  {!notification.read ? (
                    <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary, marginTop: 4 }} />
                  ) : null}
                </Card>
              );
            })}
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}
