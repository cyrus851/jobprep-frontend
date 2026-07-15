import { useLocalSearchParams } from "expo-router";
import { AIFeedbackScreen } from "@features/feedback/AIFeedbackScreen";

export default function Feedback() {
  const { feedbackId } = useLocalSearchParams<{ feedbackId: string }>();
  return <AIFeedbackScreen feedbackId={feedbackId} />;
}
