import React from "react";
import { ScrollView, View } from "react-native";
import { router } from "expo-router";
import { FileText, Plus } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Button } from "@components/ui/Button";
import { EmptyState } from "@components/ui/EmptyState";
import { CvCard } from "@components/cards/CvCard";
import { useTheme } from "@theme/ThemeProvider";
import { useCvBuilderStore } from "@store/cvBuilderStore";

export function CvListScreen() {
  const { spacing } = useTheme();
  const draft = useCvBuilderStore((s) => s.draft);
  const resetDraft = useCvBuilderStore((s) => s.resetDraft);

  const hasDraft = draft.completionPercent > 0;

  return (
    <Screen edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: spacing.md, marginBottom: spacing["2xl"] }}>
          <View>
            <Text variant="h1">My CVs</Text>
            <Text variant="body" color="secondary">
              Build and manage your resumes.
            </Text>
          </View>
        </View>

        {hasDraft ? (
          <CvCard cv={draft} onPress={() => router.push("/(cv)/builder" as never)} />
        ) : (
          <EmptyState
            icon={FileText}
            title="No CVs yet"
            description="Create your first professional CV in minutes."
          />
        )}

        <Button
          label="Create New CV"
          icon={<Plus size={18} color="#FFFFFF" />}
          onPress={() => {
            if (hasDraft) resetDraft();
            router.push("/(cv)/builder" as never);
          }}
          style={{ marginTop: spacing.xl }}
        />
      </ScrollView>
    </Screen>
  );
}
