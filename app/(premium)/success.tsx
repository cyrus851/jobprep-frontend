import { useLocalSearchParams } from "expo-router";
import { PurchaseSuccessScreen } from "@features/premium/PurchaseSuccessScreen";
import { PlanTier } from "@/types";

export default function Success() {
  const { tier } = useLocalSearchParams<{ tier: PlanTier }>();
  return <PurchaseSuccessScreen tier={tier} />;
}
