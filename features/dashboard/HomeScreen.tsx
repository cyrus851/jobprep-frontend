import React from "react";
import { RefreshControl, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { BookOpen, Crown, FileText, History as HistoryIcon, MessagesSquare } from "lucide-react-native";
import { useQueryClient } from "@tanstack/react-query";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { SectionHeader } from "@components/ui/SectionHeader";
import { SkeletonCard } from "@components/ui/Skeleton";
import { EmptyState } from "@components/ui/EmptyState";
import { StatCard } from "@components/cards/StatCard";
import { QuickActionCard } from "@components/cards/QuickActionCard";
import { RecentSessionCard } from "@components/cards/RecentSessionCard";
import { useTheme } from "@theme/ThemeProvider";
import { useAuthStore } from "@store/authStore";
import { useStatistics } from "@hooks/useProfile";
import { usePracticeHistory } from "@hooks/usePractice";
import { useNotifications } from "@hooks/useNotifications";
import { HomeHeader } from "./HomeHeader";
import { ReadinessCard } from "./ReadinessCard";
import { MotivationalQuote } from "./MotivationalQuote";

export function HomeScreen() {
  const { spacing, colors } = useTheme();
  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();

  const { data: statistics, isLoading: statsLoading } = useStatistics();
  const { data: sessions, isLoading: sessionsLoading, refetch, isRefetching } = usePracticeHistory();
  const { data: notifications } = useNotifications();
  const unreadCount = notifications?.filter((n) => !n.read).length ?? 0;

  const onRefresh = () => {
    refetch();
    queryClient.invalidateQueries();
  };

  return (
    <Screen edges={["top"]} padded={false}>
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: spacing["2xl"], paddingBottom: 140, gap: spacing["2xl"] }}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        <View style={{ marginTop: spacing.md }}>
          <HomeHeader user={user} unreadCount={unreadCount} />
        </View>

        <ReadinessCard score={user?.readinessScore ?? 0} streakDays={user?.streakDays ?? 0} />

        <View>
          <SectionHeader title="Quick Actions" />
          <View style={{ flexDirection: "row", gap: spacing.md, marginBottom: spacing.md }}>
            <QuickActionCard
              icon={MessagesSquare}
              label="Continue Practice"
              onPress={() => router.push("/(practice)/setup" as never)}
              gradient={[colors.primary, colors.secondary]}
            />
            <QuickActionCard icon={BookOpen} label="Question Bank" onPress={() => router.push("/(tabs)/practice" as never)} />
          </View>
          <View style={{ flexDirection: "row", gap: spacing.md }}>
            <QuickActionCard icon={FileText} label="Build CV" onPress={() => router.push("/(cv)/builder" as never)} />
            <QuickActionCard icon={HistoryIcon} label="History" onPress={() => router.push("/(tabs)/history" as never)} />
            <QuickActionCard icon={Crown} label="Premium" onPress={() => router.push("/(premium)" as never)} />
          </View>
        </View>

        <View>
          <SectionHeader title="Recent Sessions" actionLabel="See all" onActionPress={() => router.push("/(tabs)/history" as never)} />
          {sessionsLoading ? (
            <View style={{ flexDirection: "row", gap: spacing.md }}>
              <SkeletonCard />
              <SkeletonCard />
            </View>
          ) : sessions && sessions.length > 0 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.md }}>
              {sessions.slice(0, 6).map((session) => (
                <RecentSessionCard
                  key={session.id}
                  session={session}
                  onPress={() => router.push(`/(practice)/feedback?feedbackId=${session.feedbackId}` as never)}
                />
              ))}
            </ScrollView>
          ) : (
            <EmptyState
              icon={MessagesSquare}
              title="No sessions yet"
              description="Start your first practice session to see it here."
              actionLabel="Start Practicing"
              onAction={() => router.push("/(practice)/setup" as never)}
            />
          )}
        </View>

        <MotivationalQuote />

        <View>
          <SectionHeader title="Your Statistics" />
          {statsLoading ? (
            <View style={{ flexDirection: "row", gap: spacing.md }}>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </View>
          ) : (
            <View style={{ flexDirection: "row", gap: spacing.md }}>
              <StatCard icon={HistoryIcon} label="Practice Hours" value={`${statistics?.practiceHours ?? 0}h`} />
              <StatCard icon={MessagesSquare} label="Avg Score" value={`${statistics?.averageScore ?? 0}%`} />
              <StatCard icon={BookOpen} label="Sessions" value={`${statistics?.completedSessions ?? 0}`} />
            </View>
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}
