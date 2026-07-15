import React, { useMemo, useRef, useState } from "react";
import { FlatList, Pressable, View } from "react-native";
import { router } from "expo-router";
import BottomSheet from "@gorhom/bottom-sheet";
import { SlidersHorizontal, MessageSquareOff } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { SearchBar } from "@components/ui/SearchBar";
import { Chip } from "@components/ui/Chip";
import { EmptyState } from "@components/ui/EmptyState";
import { SkeletonCard } from "@components/ui/Skeleton";
import { QuestionCard } from "@components/cards/QuestionCard";
import { useTheme } from "@theme/ThemeProvider";
import { useDebounce } from "@hooks/useDebounce";
import { useQuestions, useToggleBookmark } from "@hooks/useQuestions";
import { QUESTION_CATEGORIES } from "@constants/questionCategories";
import { Question, QuestionCategory, QuestionDifficulty } from "@/types";
import { QuestionFilterSheet } from "./QuestionFilterSheet";

export function QuestionBankScreen() {
  const { colors, spacing, radii } = useTheme();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [activeCategory, setActiveCategory] = useState<QuestionCategory | "all">("all");
  const [categories, setCategories] = useState<QuestionCategory[]>([]);
  const [difficulties, setDifficulties] = useState<QuestionDifficulty[]>([]);

  const sheetRef = useRef<BottomSheet>(null);

  const filters = useMemo(
    () => ({
      search: debouncedSearch,
      categories: activeCategory === "all" ? categories : [activeCategory],
      difficulties,
    }),
    [debouncedSearch, activeCategory, categories, difficulties],
  );

  const { data: questions, isLoading } = useQuestions(filters);
  const { mutate: toggleBookmark } = useToggleBookmark();

  const toggleCategoryFilter = (category: QuestionCategory) => {
    setCategories((prev) => (prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]));
  };
  const toggleDifficultyFilter = (difficulty: QuestionDifficulty) => {
    setDifficulties((prev) => (prev.includes(difficulty) ? prev.filter((d) => d !== difficulty) : [...prev, difficulty]));
  };

  return (
    <Screen edges={["top"]} padded={false}>
      <View style={{ paddingHorizontal: spacing["2xl"], gap: spacing.lg }}>
        <View style={{ marginTop: spacing.md }}>
          <Text variant="h1">Question Bank</Text>
          <Text variant="body" color="secondary">
            Browse and practice real interview questions.
          </Text>
        </View>

        <View style={{ flexDirection: "row", gap: spacing.sm, alignItems: "center" }}>
          <View style={{ flex: 1 }}>
            <SearchBar value={search} onChangeText={setSearch} placeholder="Search questions" />
          </View>
          <Pressable
            onPress={() => sheetRef.current?.expand()}
            style={{
              width: 48,
              height: 48,
              borderRadius: radii.sm,
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.border,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SlidersHorizontal size={18} color={colors.text} />
          </Pressable>
        </View>

        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={[{ id: "all", label: "All" }, ...QUESTION_CATEGORIES.map((c) => ({ id: c.id, label: c.label }))]}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingRight: spacing.lg }}
          ItemSeparatorComponent={() => <View style={{ width: spacing.sm }} />}
          renderItem={({ item }) => (
            <Chip
              label={item.label}
              selected={activeCategory === item.id}
              onPress={() => setActiveCategory(item.id as QuestionCategory | "all")}
            />
          )}
        />
      </View>

      <View style={{ flex: 1, marginTop: spacing.lg }}>
        {isLoading ? (
          <View style={{ paddingHorizontal: spacing["2xl"], gap: spacing.md }}>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </View>
        ) : (
          <FlatList<Question>
            data={questions ?? []}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: spacing["2xl"], paddingBottom: 140 }}
            ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
            renderItem={({ item }) => (
              <QuestionCard
                question={item}
                onPress={() => router.push(`/(practice)/question/${item.id}` as never)}
                onToggleBookmark={() => toggleBookmark(item.id)}
              />
            )}
            ListEmptyComponent={
              <EmptyState
                icon={MessageSquareOff}
                title="No questions found"
                description="Try adjusting your search or filters."
              />
            }
          />
        )}
      </View>

      <QuestionFilterSheet
        ref={sheetRef}
        selectedCategories={categories}
        selectedDifficulties={difficulties}
        onToggleCategory={toggleCategoryFilter}
        onToggleDifficulty={toggleDifficultyFilter}
        onClear={() => {
          setCategories([]);
          setDifficulties([]);
        }}
        onApply={() => sheetRef.current?.close()}
      />
    </Screen>
  );
}
