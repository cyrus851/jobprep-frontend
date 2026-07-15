import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { Clock, TrendingUp, X } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { SearchBar } from "@components/ui/SearchBar";
import { Chip } from "@components/ui/Chip";
import { useTheme } from "@theme/ThemeProvider";
import { useDebounce } from "@hooks/useDebounce";
import { useQuestions, useToggleBookmark } from "@hooks/useQuestions";
import { QuestionCard } from "@components/cards/QuestionCard";

const TRENDING_TOPICS = ["System Design", "Behavioral", "React Native", "Leadership", "SQL"];

export function SearchScreen() {
  const { colors, spacing } = useTheme();
  const [search, setSearch] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>(["React hooks", "Salary negotiation", "STAR method"]);
  const debouncedSearch = useDebounce(search, 300);

  const { data: results } = useQuestions({ search: debouncedSearch });
  const { mutate: toggleBookmark } = useToggleBookmark();

  const suggestedQuestions = useMemo(() => (results ?? []).slice(0, 5), [results]);

  const commitSearch = (term: string) => {
    setSearch(term);
    setRecentSearches((prev) => [term, ...prev.filter((s) => s !== term)].slice(0, 6));
  };

  return (
    <Screen edges={["top", "bottom"]}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md, marginTop: spacing.md, marginBottom: spacing.xl }}>
        <View style={{ flex: 1 }}>
          <SearchBar value={search} onChangeText={setSearch} placeholder="Search questions, topics..." autoFocus onSubmit={() => commitSearch(search)} />
        </View>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text variant="bodyMedium" color="primary">
            Cancel
          </Text>
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
        {debouncedSearch.length === 0 ? (
          <>
            {recentSearches.length > 0 ? (
              <View style={{ marginBottom: spacing["2xl"] }}>
                <Text variant="bodyMedium" style={{ marginBottom: spacing.md }}>
                  Recent Searches
                </Text>
                <View style={{ gap: spacing.sm }}>
                  {recentSearches.map((term) => (
                    <Pressable
                      key={term}
                      onPress={() => commitSearch(term)}
                      style={{ flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.sm }}
                    >
                      <Clock size={16} color={colors.textSecondary} />
                      <Text variant="body" style={{ flex: 1 }}>
                        {term}
                      </Text>
                      <Pressable
                        hitSlop={8}
                        onPress={() => setRecentSearches((prev) => prev.filter((s) => s !== term))}
                      >
                        <X size={16} color={colors.textSecondary} />
                      </Pressable>
                    </Pressable>
                  ))}
                </View>
              </View>
            ) : null}

            <View>
              <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.md }}>
                <TrendingUp size={16} color={colors.primary} />
                <Text variant="bodyMedium">Trending Topics</Text>
              </View>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
                {TRENDING_TOPICS.map((topic) => (
                  <Chip key={topic} label={topic} onPress={() => commitSearch(topic)} />
                ))}
              </View>
            </View>
          </>
        ) : (
          <View style={{ gap: spacing.md }}>
            <Text variant="bodyMedium">Results</Text>
            {suggestedQuestions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                onPress={() => router.push(`/(practice)/question/${question.id}` as never)}
                onToggleBookmark={() => toggleBookmark(question.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}
