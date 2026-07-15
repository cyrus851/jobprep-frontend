import React from "react";
import { Pressable, View } from "react-native";
import { Bookmark } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Card } from "@components/ui/Card";
import { Text } from "@components/ui/Text";
import { Badge } from "@components/ui/Badge";
import { Question } from "@/types";

interface QuestionCardProps {
  question: Question;
  onPress: () => void;
  onToggleBookmark: () => void;
}

const DIFFICULTY_VARIANT = {
  beginner: "success",
  intermediate: "warning",
  advanced: "error",
} as const;

export function QuestionCard({ question, onPress, onToggleBookmark }: QuestionCardProps) {
  const { colors, spacing } = useTheme();

  return (
    <Card onPress={onPress} shadow="xs">
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
        <View style={{ flexDirection: "row", gap: spacing.sm, marginBottom: spacing.md }}>
          <Badge label={question.category.replace("-", " ")} variant="primary" />
          <Badge label={question.difficulty} variant={DIFFICULTY_VARIANT[question.difficulty]} />
        </View>
        <Pressable hitSlop={10} onPress={onToggleBookmark}>
          <Bookmark
            size={20}
            color={question.isBookmarked ? colors.primary : colors.textSecondary}
            fill={question.isBookmarked ? colors.primary : "transparent"}
          />
        </Pressable>
      </View>
      <Text variant="bodyMedium" numberOfLines={2}>
        {question.prompt}
      </Text>
      <View style={{ flexDirection: "row", gap: spacing.xs, marginTop: spacing.md, flexWrap: "wrap" }}>
        {question.tags.map((tag) => (
          <Text key={tag} variant="caption" color="secondary">
            #{tag}
          </Text>
        ))}
      </View>
    </Card>
  );
}
