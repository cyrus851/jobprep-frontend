import React from "react";
import { View } from "react-native";
import { Sparkles } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Card } from "@components/ui/Card";
import { Text } from "@components/ui/Text";
import { Badge } from "@components/ui/Badge";
import { formatRelativeDate } from "@utils/formatters";
import { PracticeSession } from "@/types";

interface RecentSessionCardProps {
  session: PracticeSession;
  score?: number;
  onPress: () => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  behavioral: "Behavioral",
  technical: "Technical",
  "system-design": "System Design",
  leadership: "Leadership",
  product: "Product",
  "hr-general": "HR & General",
  all: "Mixed",
};

export function RecentSessionCard({ session, score, onPress }: RecentSessionCardProps) {
  const { colors, spacing, radii } = useTheme();

  return (
    <Card onPress={onPress} style={{ width: 220 }} shadow="xs">
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: radii.sm,
          backgroundColor: colors.secondaryMuted,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: spacing.md,
        }}
      >
        <Sparkles size={20} color={colors.secondary} />
      </View>
      <Text variant="bodyMedium" numberOfLines={1}>
        {CATEGORY_LABELS[session.setup.category] ?? "Practice"}
      </Text>
      <Text variant="caption" color="secondary" style={{ marginTop: 2, marginBottom: spacing.md }}>
        {session.setup.questionCount} questions · {formatRelativeDate(session.startedAt)}
      </Text>
      {typeof score === "number" ? (
        <Badge label={`${score}% score`} variant={score >= 75 ? "success" : score >= 50 ? "warning" : "error"} />
      ) : null}
    </Card>
  );
}
