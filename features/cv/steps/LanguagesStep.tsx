import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import { Input } from "@components/ui/Input";
import { Chip } from "@components/ui/Chip";
import { useTheme } from "@theme/ThemeProvider";
import { useCvBuilderStore } from "@store/cvBuilderStore";
import { LanguageItem } from "@/types";
import { CvListItemRow } from "../CvListItemRow";
import { AddItemPanel } from "../AddItemPanel";

const PROFICIENCIES: LanguageItem["proficiency"][] = ["basic", "conversational", "fluent", "native"];

export function LanguagesStep() {
  const { spacing } = useTheme();
  const languages = useCvBuilderStore((s) => s.draft.languages);
  const addLanguage = useCvBuilderStore((s) => s.addLanguage);
  const removeLanguage = useCvBuilderStore((s) => s.removeLanguage);

  const [name, setName] = useState("");
  const [proficiency, setProficiency] = useState<LanguageItem["proficiency"]>("conversational");

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={{ gap: spacing.md }}>
        {languages.map((item) => (
          <CvListItemRow key={item.id} title={item.name} subtitle={item.proficiency} onRemove={() => removeLanguage(item.id)} />
        ))}

        <AddItemPanel
          label="Add Language"
          disabled={!name}
          onSave={() => {
            addLanguage({ name, proficiency });
            setName("");
            setProficiency("conversational");
          }}
        >
          <Input label="Language" value={name} onChangeText={setName} placeholder="e.g. Spanish" />
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
            {PROFICIENCIES.map((level) => (
              <Chip key={level} label={level} selected={proficiency === level} onPress={() => setProficiency(level)} />
            ))}
          </View>
        </AddItemPanel>
      </View>
    </ScrollView>
  );
}
