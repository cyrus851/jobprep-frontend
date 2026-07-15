import React, { useEffect, useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { router } from "expo-router";
import Animated, {
  Easing,
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { ChevronLeft, ChevronRight, Mic, Pause, Square, X } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Card } from "@components/ui/Card";
import { Button } from "@components/ui/Button";
import { ProgressBar } from "@components/ui/ProgressBar";
import { AlertDialog } from "@components/ui/AlertDialog";
import { LoadingIndicator } from "@components/ui/LoadingIndicator";
import { useTheme } from "@theme/ThemeProvider";
import { usePracticeStore } from "@store/practiceStore";
import { useQuestion } from "@hooks/useQuestions";
import { useSubmitPracticeSession } from "@hooks/usePractice";
import { formatDuration } from "@utils/formatters";
import { AnswerMode } from "@/types";

export function PracticeSessionScreen() {
  const { colors, spacing, radii } = useTheme();
  const session = usePracticeStore((s) => s.activeSession);
  const isPaused = usePracticeStore((s) => s.isPaused);
  const goToNext = usePracticeStore((s) => s.goToNext);
  const goToPrevious = usePracticeStore((s) => s.goToPrevious);
  const recordAnswer = usePracticeStore((s) => s.recordAnswer);
  const pauseSession = usePracticeStore((s) => s.pauseSession);
  const resumeSession = usePracticeStore((s) => s.resumeSession);
  const completeSession = usePracticeStore((s) => s.completeSession);
  const clearSession = usePracticeStore((s) => s.clearSession);

  const { mutateAsync: submitSession, isPending: isSubmitting } = useSubmitPracticeSession();

  const [mode, setMode] = useState<AnswerMode>("text");
  const [transcript, setTranscript] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const currentQuestionId = session?.questionIds[session.currentIndex];
  const { data: question } = useQuestion(currentQuestionId ?? "");

  const pulse = useSharedValue(1);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [isPaused, session?.currentIndex]);

  useEffect(() => {
    setElapsedSeconds(0);
    setTranscript("");
    setIsRecording(false);
  }, [session?.currentIndex]);

  useEffect(() => {
    if (isRecording) {
      pulse.value = withRepeat(withSequence(withTiming(1.15, { duration: 600 }), withTiming(1, { duration: 600 })), -1, true);
    } else {
      pulse.value = withTiming(1, { duration: 200, easing: Easing.out(Easing.quad) });
    }
  }, [isRecording]);

  const pulseStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.value }] }));

  if (!session || !question) {
    return (
      <Screen edges={["top"]}>
        <LoadingIndicator fullScreen label="Loading session…" />
      </Screen>
    );
  }

  const isLastQuestion = session.currentIndex === session.questionIds.length - 1;
  const progress = ((session.currentIndex + 1) / session.questionIds.length) * 100;

  const saveCurrentAnswer = (skipped = false) => {
    recordAnswer({
      questionId: question.id,
      mode,
      transcript,
      audioUri: null,
      durationSeconds: elapsedSeconds,
      skipped,
    });
  };

  const handleNext = async () => {
    saveCurrentAnswer();
    if (isLastQuestion) {
      completeSession();
      const feedback = await submitSession(session);
      clearSession();
      router.replace(`/(practice)/feedback?feedbackId=${feedback.id}` as never);
    } else {
      goToNext();
    }
  };

  const handleSkip = () => {
    saveCurrentAnswer(true);
    if (isLastQuestion) {
      handleNext();
    } else {
      goToNext();
    }
  };

  const handleExit = () => {
    clearSession();
    router.replace("/(tabs)/home" as never);
  };

  return (
    <Screen edges={["top", "bottom"]}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md, marginTop: spacing.md, marginBottom: spacing.xl }}>
        <Pressable onPress={() => setShowExitConfirm(true)} hitSlop={12}>
          <X size={24} color={colors.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <ProgressBar progress={progress} />
        </View>
        <Pressable onPress={() => (isPaused ? resumeSession() : pauseSession())} hitSlop={12}>
          <Pause size={22} color={colors.text} />
        </Pressable>
      </View>

      <Text variant="caption" color="secondary" style={{ marginBottom: spacing.sm }}>
        Question {session.currentIndex + 1} of {session.questionIds.length}
      </Text>

      <Animated.View key={question.id} entering={FadeIn.duration(300)}>
        <Card shadow="sm" style={{ marginBottom: spacing.xl }}>
          <Text variant="h3">{question.prompt}</Text>
        </Card>
      </Animated.View>

      <View style={{ flexDirection: "row", justifyContent: "center", marginBottom: spacing.xl }}>
        <Text variant="h2" style={{ fontVariant: ["tabular-nums"] }}>
          {formatDuration(elapsedSeconds)}
        </Text>
      </View>

      {mode === "voice" ? (
        <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
          <Animated.View style={pulseStyle}>
            <Pressable
              onPress={() => setIsRecording((r) => !r)}
              style={{
                width: 96,
                height: 96,
                borderRadius: radii.full,
                backgroundColor: isRecording ? colors.error : colors.primary,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {isRecording ? <Square size={32} color="#FFFFFF" /> : <Mic size={36} color="#FFFFFF" />}
            </Pressable>
          </Animated.View>
          <Text variant="body" color="secondary" style={{ marginTop: spacing.lg }}>
            {isRecording ? "Recording your answer…" : "Tap to start recording"}
          </Text>
          <Pressable onPress={() => setMode("text")} style={{ marginTop: spacing.lg }}>
            <Text variant="bodyMedium" color="primary">
              Switch to text answer
            </Text>
          </Pressable>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <TextInput
            value={transcript}
            onChangeText={setTranscript}
            multiline
            placeholder="Type your answer here…"
            placeholderTextColor={colors.textSecondary}
            style={{
              flex: 1,
              backgroundColor: colors.surface,
              borderRadius: radii.md,
              borderWidth: 1,
              borderColor: colors.border,
              padding: spacing.lg,
              fontSize: 15,
              fontFamily: "Inter_400Regular",
              color: colors.text,
              textAlignVertical: "top",
              marginBottom: spacing.md,
            }}
          />
          <Pressable onPress={() => setMode("voice")} style={{ alignSelf: "center", marginBottom: spacing.lg }}>
            <Text variant="bodyMedium" color="primary">
              Switch to voice answer
            </Text>
          </Pressable>
        </View>
      )}

      <View style={{ flexDirection: "row", gap: spacing.md }}>
        {session.currentIndex > 0 ? (
          <Button
            label="Previous"
            variant="outline"
            icon={<ChevronLeft size={18} color={colors.primary} />}
            onPress={() => {
              saveCurrentAnswer();
              goToPrevious();
            }}
            style={{ flex: 1 }}
          />
        ) : (
          <Button label="Skip" variant="outline" onPress={handleSkip} style={{ flex: 1 }} />
        )}
        <Button
          label={isLastQuestion ? "Finish" : "Next"}
          icon={!isLastQuestion ? <ChevronRight size={18} color="#FFFFFF" /> : undefined}
          iconPosition="right"
          onPress={handleNext}
          loading={isSubmitting}
          style={{ flex: 1 }}
        />
      </View>

      <AlertDialog
        visible={showExitConfirm}
        title="Exit practice session?"
        description="Your progress in this session will be lost."
        confirmLabel="Exit"
        cancelLabel="Stay"
        destructive
        onConfirm={handleExit}
        onCancel={() => setShowExitConfirm(false)}
      />
    </Screen>
  );
}
