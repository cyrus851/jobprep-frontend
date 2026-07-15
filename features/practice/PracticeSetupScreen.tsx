import React, { useState } from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { ChevronLeft, Clock } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Button } from "@components/ui/Button";
import { Card } from "@components/ui/Card";
import { ProgressBar } from "@components/ui/ProgressBar";
import { useTheme } from "@theme/ThemeProvider";
import { useStartPracticeSession } from "@hooks/usePractice";
import { QUESTION_CATEGORIES, QUESTION_COUNT_OPTIONS, QUESTION_DIFFICULTIES } from "@constants/questionCategories";
import { QuestionCategory, QuestionDifficulty } from "@/types";

const STEPS = ["category", "difficulty", "count"] as const;

export function PracticeSetupScreen() {
  const { colors, spacing, radii } = useTheme();
  const [stepIndex, setStepIndex] = useState(0);
  const [category, setCategory] = useState<QuestionCategory | "all">("all");
  const [difficulty, setDifficulty] = useState<QuestionDifficulty | "all">("all");
  const [questionCount, setQuestionCount] = useState<number>(QUESTION_COUNT_OPTIONS[1]);

  const { mutateAsync, isPending } = useStartPracticeSession();

  const estimatedMinutes = Math.round((questionCount * 2.5 * 10)) / 10;
  const step = STEPS[stepIndex];
  const isLastStep = stepIndex === STEPS.length - 1;

  const goNext = async () => {
    if (!isLastStep) {
      setStepIndex((s) => s + 1);
      return;
    }
    const session = await mutateAsync({ category, difficulty, questionCount, estimatedMinutes });
    router.replace(`/(practice)/session?sessionId=${session.id}` as never);
  };

  const goBack = () => {
    if (stepIndex === 0) {
      router.back();
      return;
    }
    setStepIndex((s) => s - 1);
  };

  return (
    <Screen edges={["top", "bottom"]}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md, marginTop: spacing.md, marginBottom: spacing.xl }}>
        <Pressable onPress={goBack} hitSlop={12}>
          <ChevronLeft size={26} color={colors.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <ProgressBar progress={((stepIndex + 1) / STEPS.length) * 100} />
        </View>
      </View>

      <View style={{ flex: 1 }}>
        {step === "category" ? (
          <Animated.View entering={FadeIn.duration(250)} exiting={FadeOut.duration(150)}>
            <Text variant="h1" style={{ marginBottom: spacing.xs }}>
              Choose a category
            </Text>
            <Text variant="body" color="secondary" style={{ marginBottom: spacing["2xl"] }}>
              What would you like to practice today?
            </Text>
            <View style={{ gap: spacing.md }}>
              <SelectableRow label="All Categories" selected={category === "all"} onPress={() => setCategory("all")} />
              {QUESTION_CATEGORIES.map((cat) => (
                <SelectableRow key={cat.id} label={cat.label} selected={category === cat.id} onPress={() => setCategory(cat.id)} />
              ))}
            </View>
          </Animated.View>
        ) : null}

        {step === "difficulty" ? (
          <Animated.View entering={FadeIn.duration(250)} exiting={FadeOut.duration(150)}>
            <Text variant="h1" style={{ marginBottom: spacing.xs }}>
              Select difficulty
            </Text>
            <Text variant="body" color="secondary" style={{ marginBottom: spacing["2xl"] }}>
              Choose your comfort level.
            </Text>
            <View style={{ gap: spacing.md }}>
              <SelectableRow label="Mixed" selected={difficulty === "all"} onPress={() => setDifficulty("all")} />
              {QUESTION_DIFFICULTIES.map((diff) => (
                <SelectableRow key={diff.id} label={diff.label} selected={difficulty === diff.id} onPress={() => setDifficulty(diff.id)} />
              ))}
            </View>
          </Animated.View>
        ) : null}

        {step === "count" ? (
          <Animated.View entering={FadeIn.duration(250)} exiting={FadeOut.duration(150)}>
            <Text variant="h1" style={{ marginBottom: spacing.xs }}>
              How many questions?
            </Text>
            <Text variant="body" color="secondary" style={{ marginBottom: spacing["2xl"] }}>
              Pick a session length that fits your schedule.
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.md, marginBottom: spacing["2xl"] }}>
              {QUESTION_COUNT_OPTIONS.map((count) => (
                <Pressable key={count} onPress={() => setQuestionCount(count)} style={{ width: "47%" }}>
                  <Card
                    padded
                    shadow="xs"
                    style={{
                      alignItems: "center",
                      borderWidth: 2,
                      borderColor: questionCount === count ? colors.primary : "transparent",
                      backgroundColor: questionCount === count ? colors.primaryMuted : colors.surface,
                    }}
                  >
                    <Text variant="h2">{count}</Text>
                    <Text variant="caption" color="secondary">
                      questions
                    </Text>
                  </Card>
                </Pressable>
              ))}
            </View>

            <Card shadow="xs" style={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: radii.sm,
                  backgroundColor: colors.secondaryMuted,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Clock size={20} color={colors.secondary} />
              </View>
              <View>
                <Text variant="bodyMedium">Estimated Duration</Text>
                <Text variant="caption" color="secondary">
                  ~{estimatedMinutes} minutes
                </Text>
              </View>
            </Card>
          </Animated.View>
        ) : null}
      </View>

      <Button
        label={isLastStep ? "Start Session" : "Continue"}
        onPress={goNext}
        loading={isPending}
        style={{ marginTop: spacing.xl }}
      />
    </Screen>
  );
}

function SelectableRow({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <Pressable onPress={onPress}>
      <Card
        padded
        shadow="none"
        style={{
          borderWidth: 1.5,
          borderColor: selected ? colors.primary : colors.border,
          backgroundColor: selected ? colors.primaryMuted : colors.surface,
        }}
      >
        <Text variant="bodyMedium" color={selected ? "primary" : "default"}>
          {label}
        </Text>
      </Card>
    </Pressable>
  );
}
