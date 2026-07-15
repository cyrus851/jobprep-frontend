import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import { Input } from "@components/ui/Input";
import { useTheme } from "@theme/ThemeProvider";
import { useCvBuilderStore } from "@store/cvBuilderStore";
import { CvListItemRow } from "../CvListItemRow";
import { AddItemPanel } from "../AddItemPanel";

export function ExperienceStep() {
  const { spacing } = useTheme();
  const experience = useCvBuilderStore((s) => s.draft.experience);
  const addExperience = useCvBuilderStore((s) => s.addExperience);
  const removeExperience = useCvBuilderStore((s) => s.removeExperience);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [description, setDescription] = useState("");

  const reset = () => {
    setCompany("");
    setRole("");
    setLocation("");
    setStartDate("");
    setEndDate("");
    setDescription("");
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={{ gap: spacing.md }}>
        {experience.map((item) => (
          <CvListItemRow
            key={item.id}
            title={`${item.role || "Role"} · ${item.company || "Company"}`}
            subtitle={`${item.startDate || "?"} — ${item.current ? "Present" : item.endDate || "?"}`}
            onRemove={() => removeExperience(item.id)}
          />
        ))}

        <AddItemPanel
          label="Add Experience"
          disabled={!company || !role}
          onSave={() => {
            addExperience({ company, role, location, startDate, endDate, current: !endDate, description });
            reset();
          }}
        >
          <Input label="Company" value={company} onChangeText={setCompany} />
          <Input label="Role" value={role} onChangeText={setRole} placeholder="e.g. Senior Frontend Engineer" />
          <Input label="Location" value={location} onChangeText={setLocation} />
          <View style={{ flexDirection: "row", gap: spacing.md }}>
            <View style={{ flex: 1 }}>
              <Input label="Start Date" value={startDate} onChangeText={setStartDate} placeholder="2022" />
            </View>
            <View style={{ flex: 1 }}>
              <Input label="End Date" value={endDate} onChangeText={setEndDate} placeholder="Present" />
            </View>
          </View>
          <Input label="Description" value={description} onChangeText={setDescription} multiline numberOfLines={3} />
        </AddItemPanel>
      </View>
    </ScrollView>
  );
}
