import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { Check, ChevronLeft } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Button } from "@components/ui/Button";
import { useTheme } from "@theme/ThemeProvider";
import { useCvBuilderStore } from "@store/cvBuilderStore";
import { CvTemplateId } from "@/types";
import { CvPreview } from "./CvPreview";

const TEMPLATES: { id: CvTemplateId; label: string }[] = [
  { id: "modern", label: "Modern" },
  { id: "professional", label: "Professional" },
  { id: "minimal", label: "Minimal" },
];

const ACCENT_COLORS = ["#4F46E5", "#7C3AED", "#16A34A", "#DC2626", "#0EA5E9", "#0F172A"];
const FONTS = ["Inter", "Georgia", "Helvetica"];

export function CvTemplatesScreen() {
  const { colors, spacing, radii } = useTheme();
  const draft = useCvBuilderStore((s) => s.draft);
  const setTemplate = useCvBuilderStore((s) => s.setTemplate);
  const setAccentColor = useCvBuilderStore((s) => s.setAccentColor);
  const setFontFamily = useCvBuilderStore((s) => s.setFontFamily);

  return (
    <Screen edges={["top", "bottom"]}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={{ marginTop: spacing.md, marginBottom: spacing.lg }}>
        <ChevronLeft size={26} color={colors.text} />
      </Pressable>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing.xl }}>
        <Text variant="h1" style={{ marginBottom: spacing.xs }}>
          Choose a Template
        </Text>
        <Text variant="body" color="secondary" style={{ marginBottom: spacing["2xl"] }}>
          Customize the look of your CV.
        </Text>

        <View style={{ marginBottom: spacing["2xl"] }}>
          <CvPreview cv={draft} />
        </View>

        <Text variant="bodyMedium" style={{ marginBottom: spacing.md }}>
          Template
        </Text>
        <View style={{ flexDirection: "row", gap: spacing.md, marginBottom: spacing["2xl"] }}>
          {TEMPLATES.map((template) => (
            <Pressable key={template.id} onPress={() => setTemplate(template.id)} style={{ flex: 1 }}>
              <View
                style={{
                  borderWidth: 2,
                  borderColor: draft.templateId === template.id ? colors.primary : colors.border,
                  borderRadius: radii.md,
                  padding: spacing.md,
                  alignItems: "center",
                  backgroundColor: draft.templateId === template.id ? colors.primaryMuted : colors.surface,
                }}
              >
                <Text variant="caption" color={draft.templateId === template.id ? "primary" : "default"} style={{ fontFamily: "Inter_600SemiBold" }}>
                  {template.label}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>

        <Text variant="bodyMedium" style={{ marginBottom: spacing.md }}>
          Accent Color
        </Text>
        <View style={{ flexDirection: "row", gap: spacing.md, marginBottom: spacing["2xl"] }}>
          {ACCENT_COLORS.map((color) => (
            <Pressable key={color} onPress={() => setAccentColor(color)}>
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: color,
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: draft.accentColor === color ? 3 : 0,
                  borderColor: colors.surface,
                  shadowColor: color,
                  shadowOpacity: draft.accentColor === color ? 0.5 : 0,
                  shadowRadius: 6,
                }}
              >
                {draft.accentColor === color ? <Check size={16} color="#FFFFFF" /> : null}
              </View>
            </Pressable>
          ))}
        </View>

        <Text variant="bodyMedium" style={{ marginBottom: spacing.md }}>
          Font
        </Text>
        <View style={{ flexDirection: "row", gap: spacing.sm, marginBottom: spacing["2xl"] }}>
          {FONTS.map((font) => (
            <Pressable
              key={font}
              onPress={() => setFontFamily(font)}
              style={{
                paddingHorizontal: spacing.lg,
                paddingVertical: spacing.sm,
                borderRadius: radii.full,
                borderWidth: 1,
                borderColor: draft.fontFamily === font ? colors.primary : colors.border,
                backgroundColor: draft.fontFamily === font ? colors.primary : colors.surface,
              }}
            >
              <Text variant="caption" style={{ color: draft.fontFamily === font ? "#FFFFFF" : colors.text, fontFamily: "Inter_600SemiBold" }}>
                {font}
              </Text>
            </Pressable>
          ))}
        </View>

        <Button label="Generate PDF" onPress={() => router.push(`/(pdf)/generate?cvId=${draft.id}` as never)} />
      </ScrollView>
    </Screen>
  );
}
