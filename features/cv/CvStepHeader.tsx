import React from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { Text } from "@components/ui/Text";
import { ProgressBar } from "@components/ui/ProgressBar";
import { useTheme } from "@theme/ThemeProvider";
import { CV_STEPS, CvStep } from "@/types";

const STEP_LABELS: Record<CvStep, string> = {
  personal: "Personal Info",
  education: "Education",
  experience: "Experience",
  skills: "Skills",
  projects: "Projects",
  languages: "Languages",
  certificates: "Certificates",
  references: "References",
};

export function CvStepHeader({ currentStep, onBack }: { currentStep: CvStep; onBack: () => void }) {
  const { colors, spacing } = useTheme();
  const stepIndex = CV_STEPS.indexOf(currentStep);

  return (
    <View style={{ marginTop: spacing.md, marginBottom: spacing.xl }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md, marginBottom: spacing.md }}>
        <Pressable onPress={onBack} hitSlop={12}>
          <ChevronLeft size={26} color={colors.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <ProgressBar progress={((stepIndex + 1) / CV_STEPS.length) * 100} />
        </View>
      </View>
      <Text variant="caption" color="secondary">
        Step {stepIndex + 1} of {CV_STEPS.length}
      </Text>
      <Text variant="h2">{STEP_LABELS[currentStep]}</Text>
    </View>
  );
}
