import React, { useMemo, useState } from "react";
import { FlatList, View } from "react-native";
import { router } from "expo-router";
import { History as HistoryIcon } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { SearchBar } from "@components/ui/SearchBar";
import { Chip } from "@components/ui/Chip";
import { EmptyState } from "@components/ui/EmptyState";
import { SkeletonCard } from "@components/ui/Skeleton";
import { AlertDialog } from "@components/ui/AlertDialog";
import { HistoryCard } from "@components/cards/HistoryCard";
import { useTheme } from "@theme/ThemeProvider";
import { useDeleteSession, usePracticeHistory } from "@hooks/usePractice";
import { useDebounce } from "@hooks/useDebounce";
import { mockFeedbacks } from "@services/mocks";
import { PracticeSession } from "@/types";

const FILTERS = ["all", "completed", "in-progress"] as const;

export function HistoryScreen() {
  const { spacing } = useTheme();
  const { data: sessions, isLoading } = usePracticeHistory();
  const { mutate: deleteSession } = useDeleteSession();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [statusFilter, setStatusFilter] = useState<(typeof FILTERS)[number]>("all");
  const [sessionToDelete, setSessionToDelete] = useState<string | null>(null);

  const scoreFor = (session: PracticeSession) =>
    mockFeedbacks.find((f) => f.id === session.feedbackId)?.overallScore;

  const filteredSessions = useMemo(() => {
    return (sessions ?? []).filter((session) => {
      if (statusFilter !== "all" && session.status !== statusFilter) return false;
      if (debouncedSearch && !session.setup.category.toLowerCase().includes(debouncedSearch.toLowerCase())) return false;
      return true;
    });
  }, [sessions, statusFilter, debouncedSearch]);

  return (
    <Screen edges={["top"]} padded={false}>
      <View style={{ paddingHorizontal: spacing["2xl"], gap: spacing.lg }}>
        <View style={{ marginTop: spacing.md }}>
          <Text variant="h1">Practice History</Text>
          <Text variant="body" color="secondary">
            Review your past sessions and progress.
          </Text>
        </View>

        <SearchBar value={search} onChangeText={setSearch} placeholder="Search by category" />

        <View style={{ flexDirection: "row", gap: spacing.sm }}>
          {FILTERS.map((filter) => (
            <Chip
              key={filter}
              label={filter === "all" ? "All" : filter === "completed" ? "Completed" : "In Progress"}
              selected={statusFilter === filter}
              onPress={() => setStatusFilter(filter)}
            />
          ))}
        </View>
      </View>

      <View style={{ flex: 1, marginTop: spacing.lg }}>
        {isLoading ? (
          <View style={{ paddingHorizontal: spacing["2xl"], gap: spacing.md }}>
            <SkeletonCard />
            <SkeletonCard />
          </View>
        ) : (
          <FlatList<PracticeSession>
            data={filteredSessions}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: spacing["2xl"], paddingBottom: 140 }}
            ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
            renderItem={({ item }) => (
              <HistoryCard
                session={item}
                score={scoreFor(item)}
                onPress={() =>
                  item.status === "completed"
                    ? router.push(`/(practice)/feedback?feedbackId=${item.feedbackId}` as never)
                    : router.push("/(practice)/session" as never)
                }
                onDelete={() => setSessionToDelete(item.id)}
              />
            )}
            ListEmptyComponent={
              <EmptyState
                icon={HistoryIcon}
                title="No practice sessions"
                description="Complete a practice session to see your history here."
                actionLabel="Start Practicing"
                onAction={() => router.push("/(practice)/setup" as never)}
              />
            }
          />
        )}
      </View>

      <AlertDialog
        visible={!!sessionToDelete}
        title="Delete session?"
        description="This will permanently remove this session and its feedback."
        confirmLabel="Delete"
        destructive
        onConfirm={() => {
          if (sessionToDelete) deleteSession(sessionToDelete);
          setSessionToDelete(null);
        }}
        onCancel={() => setSessionToDelete(null)}
      />
    </Screen>
  );
}
