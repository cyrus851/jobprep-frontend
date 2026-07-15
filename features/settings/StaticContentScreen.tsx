import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { useTheme } from "@theme/ThemeProvider";

interface ContentSection {
  heading: string;
  body: string;
}

interface StaticContentScreenProps {
  title: string;
  intro?: string;
  sections: ContentSection[];
}

export function StaticContentScreen({ title, intro, sections }: StaticContentScreenProps) {
  const { colors, spacing } = useTheme();

  return (
    <Screen edges={["top", "bottom"]}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={{ marginTop: spacing.md, marginBottom: spacing.lg }}>
        <ChevronLeft size={26} color={colors.text} />
      </Pressable>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
        <Text variant="h1" style={{ marginBottom: spacing.md }}>
          {title}
        </Text>
        {intro ? (
          <Text variant="body" color="secondary" style={{ marginBottom: spacing["2xl"] }}>
            {intro}
          </Text>
        ) : null}
        {sections.map((section) => (
          <View key={section.heading} style={{ marginBottom: spacing.xl }}>
            <Text variant="h3" style={{ marginBottom: spacing.sm }}>
              {section.heading}
            </Text>
            <Text variant="body" color="secondary">
              {section.body}
            </Text>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}
