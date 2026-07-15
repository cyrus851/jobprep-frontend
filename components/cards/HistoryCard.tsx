import React from "react";
import { Pressable, View } from "react-native";
import { Trash2 } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Card } from "@components/ui/Card";
import { Text } from "@components/ui/Text";
import { Badge } from "@components/ui/Badge";
import { formatRelativeDate } from "@utils/formatters";
import { PracticeSession } from "@/types";

interface HistoryCardProps {
  session: PracticeSession;
  score?: number;
  onPress: () => void;
  onDelete: () => void;
}

export function HistoryCard({ session, score, onPress, onDelete }: HistoryCardProps) {
  const { colors, spacing } = useTheme();

  return (
    <Card onPress={onPress} shadow="xs">
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
        <View style={{ flex: 1 }}>
          <Text variant="bodyMedium" style={{ textTransform: "capitalize" }}>
            {session.setup.category.replace("-", " ")} Practice
          </Text>
          <Text variant="caption" color="secondary" style={{ marginTop: 2 }}>
            {session.setup.questionCount} questions · {formatRelativeDate(session.startedAt)}
          </Text>
        </View>
        <Pressable hitSlop={10} onPress={onDelete}>
          <Trash2 size={18} color={colors.textSecondary} />
        </Pressable>
      </View>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: spacing.md }}>
        {typeof score === "number" ? (
          <Badge label={`${score}%`} variant={score >= 75 ? "success" : score >= 50 ? "warning" : "error"} />
        ) : (
          <Badge label={session.status} variant="neutral" />
        )}
      </View>
    </Card>
  );
}
