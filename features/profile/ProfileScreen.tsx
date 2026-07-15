import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { Crown, History, LogOut, MessagesSquare, Pencil, Settings as SettingsIcon, Sparkles, Star } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Card } from "@components/ui/Card";
import { Avatar } from "@components/ui/Avatar";
import { Badge } from "@components/ui/Badge";
import { Button } from "@components/ui/Button";
import { ProgressRing } from "@components/ui/ProgressRing";
import { SectionHeader } from "@components/ui/SectionHeader";
import { AlertDialog } from "@components/ui/AlertDialog";
import { StatCard } from "@components/cards/StatCard";
import { AchievementBadge } from "@components/cards/AchievementBadge";
import { useTheme } from "@theme/ThemeProvider";
import { useAuthStore } from "@store/authStore";
import { useAchievements, useStatistics } from "@hooks/useProfile";
import { useLogout } from "@hooks/useAuth";

export function ProfileScreen() {
  const { colors, spacing, radii } = useTheme();
  const user = useAuthStore((s) => s.user);
  const { data: statistics } = useStatistics();
  const { data: achievements } = useAchievements();
  const { mutateAsync: logout, isPending } = useLogout();
  const [showLogoutConfirm, setShowLogoutConfirm] = React.useState(false);

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/welcome" as never);
  };

  return (
    <Screen edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: spacing.md, marginBottom: spacing.xl }}>
          <Text variant="h1">Profile</Text>
          <Pressable
            onPress={() => router.push("/(settings)" as never)}
            style={{
              width: 44,
              height: 44,
              borderRadius: radii.full,
              backgroundColor: colors.surface,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SettingsIcon size={20} color={colors.text} />
          </Pressable>
        </View>

        <Card shadow="sm" style={{ alignItems: "center", marginBottom: spacing.xl }}>
          <Avatar name={user?.fullName ?? "User"} uri={user?.avatarUrl} size={88} ringColor={colors.primary} />
          <Text variant="h3" style={{ marginTop: spacing.md }}>
            {user?.fullName}
          </Text>
          <Text variant="body" color="secondary">
            {user?.headline}
          </Text>
          <View style={{ flexDirection: "row", gap: spacing.sm, marginTop: spacing.md }}>
            {user?.planTier !== "free" ? (
              <Badge label={user?.planTier === "teams" ? "Teams" : "Pro Member"} variant="primary" icon={<Crown size={12} color={colors.primary} />} />
            ) : (
              <Badge label="Free Plan" variant="neutral" />
            )}
          </View>
          {user?.bio ? (
            <Text variant="body" color="secondary" style={{ textAlign: "center", marginTop: spacing.md }}>
              {user.bio}
            </Text>
          ) : null}

          <View style={{ flexDirection: "row", gap: spacing.md, marginTop: spacing.xl, alignSelf: "stretch" }}>
            <Button label="Edit Profile" variant="outline" icon={<Pencil size={16} color={colors.primary} />} onPress={() => router.push("/(profile)/edit" as never)} style={{ flex: 1 }} />
            <Button label="Upgrade" icon={<Sparkles size={16} color="#FFFFFF" />} onPress={() => router.push("/(premium)" as never)} style={{ flex: 1 }} />
          </View>
        </Card>

        <Pressable onPress={() => router.push("/(profile)/readiness" as never)}>
          <Card shadow="xs" style={{ flexDirection: "row", alignItems: "center", gap: spacing.lg, marginBottom: spacing.xl }}>
            <ProgressRing progress={user?.readinessScore ?? 0} size={64} strokeWidth={7} showPercent={false} />
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium">Job Readiness Score</Text>
              <Text variant="caption" color="secondary">
                {user?.readinessScore ?? 0}% ready — tap to view details
              </Text>
            </View>
          </Card>
        </Pressable>

        <SectionHeader title="Statistics" />
        <View style={{ flexDirection: "row", gap: spacing.md, marginBottom: spacing.xl }}>
          <StatCard icon={History} label="Practice Hours" value={`${statistics?.practiceHours ?? 0}h`} />
          <StatCard icon={MessagesSquare} label="Sessions" value={`${statistics?.completedSessions ?? 0}`} />
          <StatCard icon={Star} label="Avg Score" value={`${statistics?.averageScore ?? 0}%`} />
        </View>

        <SectionHeader title="Achievements" actionLabel="View all" onActionPress={() => router.push("/(profile)/readiness" as never)} />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.lg, marginBottom: spacing.xl }}>
          {(achievements ?? []).slice(0, 4).map((achievement) => (
            <AchievementBadge key={achievement.id} achievement={achievement} />
          ))}
        </View>

        <Button
          label="Logout"
          variant="danger"
          icon={<LogOut size={16} color="#FFFFFF" />}
          onPress={() => setShowLogoutConfirm(true)}
        />
      </ScrollView>

      <AlertDialog
        visible={showLogoutConfirm}
        title="Logout?"
        description="You'll need to log in again to access your account."
        confirmLabel="Logout"
        destructive
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </Screen>
  );
}
