import React, { forwardRef } from "react";
import { View } from "react-native";
import BottomSheet from "@gorhom/bottom-sheet";
import { AppBottomSheet } from "@components/ui/AppBottomSheet";
import { Text } from "@components/ui/Text";
import { Chip } from "@components/ui/Chip";
import { Button } from "@components/ui/Button";
import { useTheme } from "@theme/ThemeProvider";
import { QUESTION_CATEGORIES, QUESTION_DIFFICULTIES } from "@constants/questionCategories";
import { QuestionCategory, QuestionDifficulty } from "@/types";

interface QuestionFilterSheetProps {
  selectedCategories: QuestionCategory[];
  selectedDifficulties: QuestionDifficulty[];
  onToggleCategory: (category: QuestionCategory) => void;
  onToggleDifficulty: (difficulty: QuestionDifficulty) => void;
  onClear: () => void;
  onApply: () => void;
}

export const QuestionFilterSheet = forwardRef<BottomSheet, QuestionFilterSheetProps>(
  ({ selectedCategories, selectedDifficulties, onToggleCategory, onToggleDifficulty, onClear, onApply }, ref) => {
    const { spacing } = useTheme();

    return (
      <AppBottomSheet ref={ref} snapPoints={["55%"]}>
        <Text variant="h3" style={{ marginBottom: spacing.lg }}>
          Filters
        </Text>

        <Text variant="bodyMedium" style={{ marginBottom: spacing.sm }}>
          Category
        </Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginBottom: spacing.xl }}>
          {QUESTION_CATEGORIES.map((cat) => (
            <Chip
              key={cat.id}
              label={cat.label}
              selected={selectedCategories.includes(cat.id)}
              onPress={() => onToggleCategory(cat.id)}
            />
          ))}
        </View>

        <Text variant="bodyMedium" style={{ marginBottom: spacing.sm }}>
          Difficulty
        </Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginBottom: spacing["2xl"] }}>
          {QUESTION_DIFFICULTIES.map((diff) => (
            <Chip
              key={diff.id}
              label={diff.label}
              selected={selectedDifficulties.includes(diff.id)}
              onPress={() => onToggleDifficulty(diff.id)}
            />
          ))}
        </View>

        <View style={{ flexDirection: "row", gap: spacing.md }}>
          <Button label="Clear" variant="outline" onPress={onClear} style={{ flex: 1 }} />
          <Button label="Apply Filters" onPress={onApply} style={{ flex: 1 }} />
        </View>
      </AppBottomSheet>
    );
  },
);

QuestionFilterSheet.displayName = "QuestionFilterSheet";
