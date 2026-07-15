import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, Share, View } from "react-native";
import { router } from "expo-router";
import { CheckCircle2, RotateCcw, Share2, TrendingUp, XCircle } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Card } from "@components/ui/Card";
import { Button } from "@components/ui/Button";
import { ProgressRing } from "@components/ui/ProgressRing";
import { LoadingIndicator } from "@components/ui/LoadingIndicator";
import { RadarChart } from "@components/charts/RadarChart";
import { ImprovementTimeline } from "@components/charts/ImprovementTimeline";
import { ConfettiOverlay } from "@components/feedback/ConfettiOverlay";
import { useTheme } from "@theme/ThemeProvider";
import { useSessionFeedback, usePracticeHistory } from "@hooks/usePractice";

export function AIFeedbackScreen({ feedbackId }: { feedbackId: string }) {
  const { colors, spacing } = useTheme();
  const { data: feedback, isLoading } = useSessionFeedback(feedbackId);
  const { data: history } = usePracticeHistory();
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (feedback && feedback.overallScore >= 80) {
      setShowConfetti(true);
      const timeout = setTimeout(() => setShowConfetti(false), 2500);
      return () => clearTimeout(timeout);
    }
  }, [feedback]);

  if (isLoading || !feedback) {
    return (
      <Screen edges={["top"]}>
        <LoadingIndicator fullScreen label="Analyzing your answers…" />
      </Screen>
    );
  }

  const timelinePoints = (history ?? [])
    .slice(0, 5)
    .reverse()
    .map((session, index) => ({ label: `#${index + 1}`, score: 60 + ((index * 37) % 35) }));

  const handleShare = () => {
    Share.share({
      message: `I just scored ${feedback.overallScore}% on my JobPrep interview practice session!`,
    });
  };

  return (
    <Screen edges={["top", "bottom"]}>
      <ConfettiOverlay active={showConfetti} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
        <View style={{ alignItems: "center", marginTop: spacing.xl, marginBottom: spacing["2xl"] }}>
          <Text variant="h2" style={{ marginBottom: spacing.lg }}>
            Session Complete!
          </Text>
          <ProgressRing
            progress={feedback.overallScore}
            size={160}
            strokeWidth={14}
            color={feedback.overallScore >= 75 ? colors.success : feedback.overallScore >= 50 ? colors.warning : colors.error}
          />
          <Text variant="body" color="secondary" style={{ marginTop: spacing.md }}>
            Overall Score
          </Text>
        </View>

        <Card shadow="xs" style={{ marginBottom: spacing.lg, alignItems: "center" }}>
          <Text variant="bodyMedium" style={{ marginBottom: spacing.md }}>
            Performance Breakdown
          </Text>
          <RadarChart data={feedback.radar} />
        </Card>

        <Card shadow="xs" style={{ marginBottom: spacing.lg }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.md }}>
            <CheckCircle2 size={18} color={colors.success} />
            <Text variant="bodyMedium">Strengths</Text>
          </View>
          {feedback.strengths.map((item) => (
            <Text key={item} variant="body" color="secondary" style={{ marginBottom: spacing.xs }}>
              • {item}
            </Text>
          ))}
        </Card>

        <Card shadow="xs" style={{ marginBottom: spacing.lg }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.md }}>
            <XCircle size={18} color={colors.error} />
            <Text variant="bodyMedium">Areas to Improve</Text>
          </View>
          {feedback.weaknesses.map((item) => (
            <Text key={item} variant="body" color="secondary" style={{ marginBottom: spacing.xs }}>
              • {item}
            </Text>
          ))}
        </Card>

        <Card shadow="xs" style={{ marginBottom: spacing.lg, backgroundColor: colors.primaryMuted, borderWidth: 0 }}>
          <Text variant="bodyMedium" style={{ marginBottom: spacing.md }}>
            Suggestions
          </Text>
          {feedback.suggestions.map((item) => (
            <Text key={item} variant="body" color="secondary" style={{ marginBottom: spacing.xs }}>
              • {item}
            </Text>
          ))}
        </Card>

        {timelinePoints.length > 1 ? (
          <Card shadow="xs" style={{ marginBottom: spacing.xl }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.md }}>
              <TrendingUp size={18} color={colors.primary} />
              <Text variant="bodyMedium">Improvement Timeline</Text>
            </View>
            <ImprovementTimeline points={timelinePoints} />
          </Card>
        ) : null}

        <View style={{ flexDirection: "row", gap: spacing.md }}>
          <Button
            label="Retry Practice"
            variant="outline"
            icon={<RotateCcw size={16} color={colors.primary} />}
            onPress={() => router.replace("/(practice)/setup" as never)}
            style={{ flex: 1 }}
          />
          <Button
            label="Share Results"
            icon={<Share2 size={16} color="#FFFFFF" />}
            onPress={handleShare}
            style={{ flex: 1 }}
          />
        </View>

        <Pressable onPress={() => router.replace("/(tabs)/home" as never)} style={{ alignSelf: "center", marginTop: spacing.xl }}>
          <Text variant="bodyMedium" color="secondary">
            Back to Home
          </Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}
