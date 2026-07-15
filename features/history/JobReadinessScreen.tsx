import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { CheckCircle2, ChevronLeft, Circle } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Card } from "@components/ui/Card";
import { ProgressRing } from "@components/ui/ProgressRing";
import { SectionHeader } from "@components/ui/SectionHeader";
import { AchievementBadge } from "@components/cards/AchievementBadge";
import { useTheme } from "@theme/ThemeProvider";
import { useAuthStore } from "@store/authStore";
import { useAchievements } from "@hooks/useProfile";

interface Milestone {
  id: string;
  label: string;
  done: boolean;
}

const MILESTONES: Milestone[] = [
  { id: "m1", label: "Complete your profile", done: true },
  { id: "m2", label: "Finish 5 practice sessions", done: true },
  { id: "m3", label: "Build your first CV", done: true },
  { id: "m4", label: "Score 80%+ on a session", done: false },
  { id: "m5", label: "Maintain a 7-day streak", done: false },
  { id: "m6", label: "Complete all question categories", done: false },
];

export function JobReadinessScreen() {
  const { colors, spacing, radii } = useTheme();
  const user = useAuthStore((s) => s.user);
  const { data: achievements } = useAchievements();

  const completedCount = MILESTONES.filter((m) => m.done).length;
  const completionPercent = Math.round((completedCount / MILESTONES.length) * 100);

  return (
    <Screen edges={["top", "bottom"]}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={{ marginTop: spacing.md, marginBottom: spacing.lg }}>
        <ChevronLeft size={26} color={colors.text} />
      </Pressable>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
        <Text variant="h1" style={{ marginBottom: spacing.xs }}>
          Job Readiness
        </Text>
        <Text variant="body" color="secondary" style={{ marginBottom: spacing["2xl"] }}>
          Track your milestones toward being interview-ready.
        </Text>

        <Card shadow="md" style={{ alignItems: "center", marginBottom: spacing["2xl"] }}>
          <ProgressRing progress={user?.readinessScore ?? completionPercent} size={140} strokeWidth={12} />
          <Text variant="bodyMedium" style={{ marginTop: spacing.md }}>
            Overall Readiness
          </Text>
        </Card>

        <SectionHeader title="Milestones" />
        <View style={{ gap: spacing.sm, marginBottom: spacing["2xl"] }}>
          {MILESTONES.map((milestone) => (
            <Card key={milestone.id} shadow="xs" padded style={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
              {milestone.done ? (
                <CheckCircle2 size={22} color={colors.success} />
              ) : (
                <Circle size={22} color={colors.border} />
              )}
              <Text variant="body" style={{ flex: 1, textDecorationLine: milestone.done ? "line-through" : "none" }} color={milestone.done ? "secondary" : "default"}>
                {milestone.label}
              </Text>
            </Card>
          ))}
        </View>

        <SectionHeader title="Achievements" />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.lg, justifyContent: "flex-start" }}>
          {(achievements ?? []).map((achievement) => (
            <AchievementBadge key={achievement.id} achievement={achievement} />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}
