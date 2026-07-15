import { useLocalSearchParams } from "expo-router";
import { PdfSuccessScreen } from "@features/pdf/PdfSuccessScreen";

export default function Success() {
  const { url } = useLocalSearchParams<{ url: string }>();
  return <PdfSuccessScreen url={decodeURIComponent(url)} />;
}
