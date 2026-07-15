import { useLocalSearchParams } from "expo-router";
import { QuestionDetailScreen } from "@features/questions/QuestionDetailScreen";

export default function QuestionDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <QuestionDetailScreen questionId={id} />;
}
