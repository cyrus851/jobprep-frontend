import React from "react";
import { Briefcase, FileText, MessageSquareText } from "lucide-react-native";

export interface OnboardingPage {
  key: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  gradient: [string, string];
  headline: string;
  description: string;
  bullets?: string[];
}

export const ONBOARDING_PAGES: OnboardingPage[] = [
  {
    key: "welcome",
    icon: Briefcase,
    gradient: ["#4F46E5", "#7C3AED"],
    headline: "Land Your Dream Job",
    description:
      "JobPrep helps you practice interviews, build standout CVs, and track your readiness — all in one place.",
  },
  {
    key: "practice",
    icon: MessageSquareText,
    gradient: ["#7C3AED", "#8B5CF6"],
    headline: "Practice Interviews",
    description: "Rehearse with real questions and get instant, actionable feedback every time.",
    bullets: ["AI Interview Practice", "Instant Feedback", "Real Questions"],
  },
  {
    key: "cv",
    icon: FileText,
    gradient: ["#4F46E5", "#6366F1"],
    headline: "Create Professional CVs",
    description: "Build a polished, recruiter-ready CV in minutes with beautiful templates.",
  },
];
