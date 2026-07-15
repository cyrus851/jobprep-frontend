import React from "react";
import { View } from "react-native";
import { FileText } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Card } from "@components/ui/Card";
import { Text } from "@components/ui/Text";
import { ProgressBar } from "@components/ui/ProgressBar";
import { formatRelativeDate, formatPercent } from "@utils/formatters";
import { CvDocument } from "@/types";

interface CvCardProps {
  cv: CvDocument;
  onPress: () => void;
}

export function CvCard({ cv, onPress }: CvCardProps) {
  const { colors, spacing, radii } = useTheme();

  return (
    <Card onPress={onPress} shadow="xs">
      <View style={{ flexDirection: "row", gap: spacing.md, alignItems: "center", marginBottom: spacing.md }}>
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: radii.sm,
            backgroundColor: `${cv.accentColor}22`,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FileText size={22} color={cv.accentColor} />
        </View>
        <View style={{ flex: 1 }}>
          <Text variant="bodyMedium" numberOfLines={1}>
            {cv.title || "Untitled CV"}
          </Text>
          <Text variant="caption" color="secondary">
            Updated {formatRelativeDate(cv.updatedAt)}
          </Text>
        </View>
      </View>
      <ProgressBar progress={cv.completionPercent} color={cv.accentColor} />
      <Text variant="caption" color="secondary" style={{ marginTop: spacing.xs }}>
        {formatPercent(cv.completionPercent)} complete
      </Text>
    </Card>
  );
}
