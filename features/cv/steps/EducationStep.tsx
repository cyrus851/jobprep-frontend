import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import { Input } from "@components/ui/Input";
import { useTheme } from "@theme/ThemeProvider";
import { useCvBuilderStore } from "@store/cvBuilderStore";
import { CvListItemRow } from "../CvListItemRow";
import { AddItemPanel } from "../AddItemPanel";

export function EducationStep() {
  const { spacing } = useTheme();
  const education = useCvBuilderStore((s) => s.draft.education);
  const addEducation = useCvBuilderStore((s) => s.addEducation);
  const removeEducation = useCvBuilderStore((s) => s.removeEducation);

  const [institution, setInstitution] = useState("");
  const [degree, setDegree] = useState("");
  const [fieldOfStudy, setFieldOfStudy] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const reset = () => {
    setInstitution("");
    setDegree("");
    setFieldOfStudy("");
    setStartDate("");
    setEndDate("");
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={{ gap: spacing.md }}>
        {education.map((item) => (
          <CvListItemRow
            key={item.id}
            title={`${item.degree || "Degree"} · ${item.institution || "Institution"}`}
            subtitle={`${item.startDate || "?"} — ${item.current ? "Present" : item.endDate || "?"}`}
            onRemove={() => removeEducation(item.id)}
          />
        ))}

        <AddItemPanel
          label="Add Education"
          disabled={!institution || !degree}
          onSave={() => {
            addEducation({
              institution,
              degree,
              fieldOfStudy,
              startDate,
              endDate,
              current: !endDate,
              description: "",
            });
            reset();
          }}
        >
          <Input label="Institution" value={institution} onChangeText={setInstitution} />
          <Input label="Degree" value={degree} onChangeText={setDegree} placeholder="e.g. B.Sc. Computer Science" />
          <Input label="Field of Study" value={fieldOfStudy} onChangeText={setFieldOfStudy} />
          <View style={{ flexDirection: "row", gap: spacing.md }}>
            <View style={{ flex: 1 }}>
              <Input label="Start Date" value={startDate} onChangeText={setStartDate} placeholder="2020" />
            </View>
            <View style={{ flex: 1 }}>
              <Input label="End Date" value={endDate} onChangeText={setEndDate} placeholder="2024" />
            </View>
          </View>
        </AddItemPanel>
      </View>
    </ScrollView>
  );
}
