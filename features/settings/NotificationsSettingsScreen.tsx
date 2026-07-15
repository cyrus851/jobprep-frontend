import React from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { Bell, ChevronLeft, MessageSquareText, TrendingUp } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Card } from "@components/ui/Card";
import { useTheme } from "@theme/ThemeProvider";
import { useSettingsStore } from "@store/settingsStore";
import { SettingsRow } from "./SettingsRow";

export function NotificationsSettingsScreen() {
  const { colors, spacing } = useTheme();
  const notificationsEnabled = useSettingsStore((s) => s.notificationsEnabled);
  const toggleNotifications = useSettingsStore((s) => s.toggleNotifications);
  const practiceRemindersEnabled = useSettingsStore((s) => s.practiceRemindersEnabled);
  const togglePracticeReminders = useSettingsStore((s) => s.togglePracticeReminders);

  return (
    <Screen edges={["top", "bottom"]}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={{ marginTop: spacing.md, marginBottom: spacing.lg }}>
        <ChevronLeft size={26} color={colors.text} />
      </Pressable>

      <Text variant="h1" style={{ marginBottom: spacing["2xl"] }}>
        Notifications
      </Text>

      <Card shadow="xs">
        <SettingsRow
          icon={Bell}
          label="Push Notifications"
          description="Enable all push notifications"
          toggle={{ value: notificationsEnabled, onChange: toggleNotifications }}
        />
        <View style={{ height: 1, backgroundColor: colors.borderMuted }} />
        <SettingsRow
          icon={MessageSquareText}
          label="Practice Reminders"
          description="Daily reminders to keep your streak"
          toggle={{ value: practiceRemindersEnabled, onChange: togglePracticeReminders }}
        />
        <View style={{ height: 1, backgroundColor: colors.borderMuted }} />
        <SettingsRow icon={TrendingUp} label="Progress Updates" description="Weekly summary of your progress" toggle={{ value: true, onChange: () => {} }} />
      </Card>
    </Screen>
  );
}
