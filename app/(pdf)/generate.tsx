import { useLocalSearchParams } from "expo-router";
import { PdfGenerateScreen } from "@features/pdf/PdfGenerateScreen";

export default function Generate() {
  const { cvId } = useLocalSearchParams<{ cvId: string }>();
  return <PdfGenerateScreen cvId={cvId} />;
}
