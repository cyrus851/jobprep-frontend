import React from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { ChevronLeft, Fingerprint, KeyRound, ShieldAlert } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Card } from "@components/ui/Card";
import { useTheme } from "@theme/ThemeProvider";
import { useSettingsStore } from "@store/settingsStore";
import { SettingsRow } from "./SettingsRow";

export function SecuritySettingsScreen() {
  const { colors, spacing } = useTheme();
  const biometricLockEnabled = useSettingsStore((s) => s.biometricLockEnabled);
  const toggleBiometricLock = useSettingsStore((s) => s.toggleBiometricLock);

  return (
    <Screen edges={["top", "bottom"]}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={{ marginTop: spacing.md, marginBottom: spacing.lg }}>
        <ChevronLeft size={26} color={colors.text} />
      </Pressable>

      <Text variant="h1" style={{ marginBottom: spacing["2xl"] }}>
        Security
      </Text>

      <Card shadow="xs" style={{ marginBottom: spacing.xl }}>
        <SettingsRow
          icon={Fingerprint}
          label="Biometric Lock"
          description="Require Face ID / Touch ID to open the app"
          toggle={{ value: biometricLockEnabled, onChange: toggleBiometricLock }}
        />
        <View style={{ height: 1, backgroundColor: colors.borderMuted }} />
        <SettingsRow icon={KeyRound} label="Change Password" onPress={() => router.push("/(auth)/forgot-password" as never)} />
      </Card>

      <Card shadow="xs">
        <SettingsRow icon={ShieldAlert} label="Active Sessions" description="Manage devices logged into your account" onPress={() => {}} />
      </Card>
    </Screen>
  );
}
