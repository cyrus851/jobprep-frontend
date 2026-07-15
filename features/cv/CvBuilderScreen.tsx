import React from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { Screen } from "@components/ui/Screen";
import { Button } from "@components/ui/Button";
import { useTheme } from "@theme/ThemeProvider";
import { useCvBuilderStore } from "@store/cvBuilderStore";
import { CV_STEPS } from "@/types";
import { CvStepHeader } from "./CvStepHeader";
import { PersonalStep } from "./steps/PersonalStep";
import { EducationStep } from "./steps/EducationStep";
import { ExperienceStep } from "./steps/ExperienceStep";
import { SkillsStep } from "./steps/SkillsStep";
import { ProjectsStep } from "./steps/ProjectsStep";
import { LanguagesStep } from "./steps/LanguagesStep";
import { CertificatesStep } from "./steps/CertificatesStep";
import { ReferencesStep } from "./steps/ReferencesStep";

const STEP_COMPONENTS: Record<(typeof CV_STEPS)[number], React.ComponentType> = {
  personal: PersonalStep,
  education: EducationStep,
  experience: ExperienceStep,
  skills: SkillsStep,
  projects: ProjectsStep,
  languages: LanguagesStep,
  certificates: CertificatesStep,
  references: ReferencesStep,
};

export function CvBuilderScreen() {
  const { spacing } = useTheme();
  const currentStep = useCvBuilderStore((s) => s.currentStep);
  const nextStep = useCvBuilderStore((s) => s.nextStep);
  const previousStep = useCvBuilderStore((s) => s.previousStep);

  const stepIndex = CV_STEPS.indexOf(currentStep);
  const isLastStep = stepIndex === CV_STEPS.length - 1;
  const StepComponent = STEP_COMPONENTS[currentStep];

  const handleBack = () => {
    if (stepIndex === 0) {
      router.back();
    } else {
      previousStep();
    }
  };

  const handleNext = () => {
    if (isLastStep) {
      router.push("/(cv)/templates" as never);
    } else {
      nextStep();
    }
  };

  return (
    <Screen edges={["top", "bottom"]}>
      <CvStepHeader currentStep={currentStep} onBack={handleBack} />

      <View style={{ flex: 1 }}>
        <StepComponent />
      </View>

      <Button label={isLastStep ? "Choose Template" : "Continue"} onPress={handleNext} style={{ marginTop: spacing.lg }} />
    </Screen>
  );
}
