import React, { useState } from "react";
import { Pressable, View } from "react-native";
import { X } from "lucide-react-native";
import { Input } from "@components/ui/Input";
import { Text } from "@components/ui/Text";
import { Button } from "@components/ui/Button";
import { useTheme } from "@theme/ThemeProvider";
import { useCvBuilderStore } from "@store/cvBuilderStore";

export function SkillsStep() {
  const { colors, spacing, radii } = useTheme();
  const skills = useCvBuilderStore((s) => s.draft.skills);
  const addSkill = useCvBuilderStore((s) => s.addSkill);
  const removeSkill = useCvBuilderStore((s) => s.removeSkill);
  const [name, setName] = useState("");

  const handleAdd = () => {
    if (!name.trim()) return;
    addSkill({ name: name.trim(), level: 3 });
    setName("");
  };

  return (
    <View style={{ gap: spacing.xl }}>
      <Text variant="body" color="secondary">
        Add your key skills. These help recruiters quickly assess your fit.
      </Text>

      <View style={{ flexDirection: "row", gap: spacing.md, alignItems: "flex-end" }}>
        <View style={{ flex: 1 }}>
          <Input placeholder="e.g. React Native" value={name} onChangeText={setName} onSubmitEditing={handleAdd} returnKeyType="done" />
        </View>
        <Button label="Add" onPress={handleAdd} fullWidth={false} style={{ height: 54 }} />
      </View>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
        {skills.map((skill) => (
          <View
            key={skill.id}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
              backgroundColor: colors.primaryMuted,
              borderRadius: radii.full,
              paddingHorizontal: spacing.lg,
              paddingVertical: spacing.sm,
            }}
          >
            <Text variant="caption" color="primary" style={{ fontFamily: "Inter_600SemiBold" }}>
              {skill.name}
            </Text>
            <Pressable onPress={() => removeSkill(skill.id)} hitSlop={8}>
              <X size={14} color={colors.primary} />
            </Pressable>
          </View>
        ))}
      </View>
    </View>
  );
}
