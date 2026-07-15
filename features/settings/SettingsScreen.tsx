import React, { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import {
  Bell,
  ChevronLeft,
  FileText,
  HelpCircle,
  Info,
  Lock,
  Moon,
  ShieldCheck,
  Trash2,
} from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Card } from "@components/ui/Card";
import { SectionHeader } from "@components/ui/SectionHeader";
import { AlertDialog } from "@components/ui/AlertDialog";
import { useTheme } from "@theme/ThemeProvider";
import { useSettingsStore } from "@store/settingsStore";
import { useDeleteAccount } from "@hooks/useProfile";
import { SettingsRow } from "./SettingsRow";

export function SettingsScreen() {
  const { colors, spacing } = useTheme();
  const isDark = useTheme().isDark;
  const setThemePreference = useSettingsStore((s) => s.setThemePreference);
  const { mutateAsync: deleteAccount } = useDeleteAccount();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDeleteAccount = async () => {
    await deleteAccount();
    router.replace("/(auth)/welcome" as never);
  };

  return (
    <Screen edges={["top", "bottom"]}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={{ marginTop: spacing.md, marginBottom: spacing.lg }}>
        <ChevronLeft size={26} color={colors.text} />
      </Pressable>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing.xl }}>
        <Text variant="h1" style={{ marginBottom: spacing["2xl"] }}>
          Settings
        </Text>

        <SectionHeader title="Preferences" />
        <Card shadow="xs" style={{ marginBottom: spacing.xl }}>
          <SettingsRow
            icon={Moon}
            label="Dark Mode"
            description="Switch between light and dark theme"
            toggle={{ value: isDark, onChange: (value) => setThemePreference(value ? "dark" : "light") }}
          />
          <View style={{ height: 1, backgroundColor: colors.borderMuted }} />
          <SettingsRow icon={Bell} label="Notifications" description="Manage push notifications" onPress={() => router.push("/(settings)/notifications" as never)} />
        </Card>

        <SectionHeader title="Privacy & Security" />
        <Card shadow="xs" style={{ marginBottom: spacing.xl }}>
          <SettingsRow icon={Lock} label="Privacy" onPress={() => router.push("/(settings)/privacy" as never)} />
          <View style={{ height: 1, backgroundColor: colors.borderMuted }} />
          <SettingsRow icon={ShieldCheck} label="Security" onPress={() => router.push("/(settings)/security" as never)} />
        </Card>

        <SectionHeader title="Support" />
        <Card shadow="xs" style={{ marginBottom: spacing.xl }}>
          <SettingsRow icon={HelpCircle} label="Help & FAQ" onPress={() => router.push("/(settings)/help" as never)} />
          <View style={{ height: 1, backgroundColor: colors.borderMuted }} />
          <SettingsRow icon={FileText} label="Terms of Service" onPress={() => router.push("/(settings)/terms" as never)} />
          <View style={{ height: 1, backgroundColor: colors.borderMuted }} />
          <SettingsRow icon={Info} label="About JobPrep" onPress={() => router.push("/(settings)/about" as never)} />
        </Card>

        <SectionHeader title="Danger Zone" />
        <Card shadow="xs">
          <SettingsRow icon={Trash2} label="Delete Account" destructive onPress={() => setShowDeleteConfirm(true)} />
        </Card>
      </ScrollView>

      <AlertDialog
        visible={showDeleteConfirm}
        title="Delete your account?"
        description="This action is permanent and cannot be undone. All your data will be lost."
        confirmLabel="Delete Account"
        destructive
        onConfirm={handleDeleteAccount}
        onCancel={() => setShowDeleteConfirm(false)}
      />
    </Screen>
  );
}
