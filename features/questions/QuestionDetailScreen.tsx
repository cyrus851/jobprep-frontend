import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { Bookmark, ChevronLeft, Lightbulb, MessagesSquare } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Card } from "@components/ui/Card";
import { Badge } from "@components/ui/Badge";
import { Button } from "@components/ui/Button";
import { LoadingIndicator } from "@components/ui/LoadingIndicator";
import { useTheme } from "@theme/ThemeProvider";
import { useQuestion, useToggleBookmark } from "@hooks/useQuestions";

const DIFFICULTY_VARIANT = { beginner: "success", intermediate: "warning", advanced: "error" } as const;

export function QuestionDetailScreen({ questionId }: { questionId: string }) {
  const { colors, spacing, radii } = useTheme();
  const { data: question, isLoading } = useQuestion(questionId);
  const { mutate: toggleBookmark } = useToggleBookmark();

  if (isLoading || !question) {
    return (
      <Screen edges={["top"]}>
        <LoadingIndicator fullScreen label="Loading question…" />
      </Screen>
    );
  }

  return (
    <Screen edges={["top", "bottom"]}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: spacing.md, marginBottom: spacing.lg }}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ChevronLeft size={26} color={colors.text} />
        </Pressable>
        <Pressable onPress={() => toggleBookmark(question.id)} hitSlop={12}>
          <Bookmark size={22} color={question.isBookmarked ? colors.primary : colors.textSecondary} fill={question.isBookmarked ? colors.primary : "transparent"} />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
        <View style={{ flexDirection: "row", gap: spacing.sm, marginBottom: spacing.lg }}>
          <Badge label={question.category.replace("-", " ")} variant="primary" />
          <Badge label={question.difficulty} variant={DIFFICULTY_VARIANT[question.difficulty]} />
        </View>

        <Text variant="h2" style={{ marginBottom: spacing["2xl"] }}>
          {question.prompt}
        </Text>

        <Card shadow="xs" style={{ marginBottom: spacing.lg }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.md }}>
            <Lightbulb size={18} color={colors.warning} />
            <Text variant="bodyMedium">Hints</Text>
          </View>
          <View style={{ gap: spacing.sm }}>
            {question.hints.map((hint, index) => (
              <Text key={index} variant="body" color="secondary">
                {index + 1}. {hint}
              </Text>
            ))}
          </View>
        </Card>

        <Card shadow="xs" style={{ marginBottom: spacing.lg, backgroundColor: colors.primaryMuted, borderWidth: 0 }}>
          <Text variant="bodyMedium" style={{ marginBottom: spacing.sm }}>
            Model Answer
          </Text>
          <Text variant="body" color="secondary">
            {question.modelAnswer}
          </Text>
        </Card>

        <Button
          label="Practice This Question"
          icon={<MessagesSquare size={18} color="#FFFFFF" />}
          onPress={() => router.push("/(practice)/session" as never)}
        />
      </ScrollView>
    </Screen>
  );
}
