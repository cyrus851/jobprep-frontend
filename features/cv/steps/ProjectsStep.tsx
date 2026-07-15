import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import { Input } from "@components/ui/Input";
import { useTheme } from "@theme/ThemeProvider";
import { useCvBuilderStore } from "@store/cvBuilderStore";
import { CvListItemRow } from "../CvListItemRow";
import { AddItemPanel } from "../AddItemPanel";

export function ProjectsStep() {
  const { spacing } = useTheme();
  const projects = useCvBuilderStore((s) => s.draft.projects);
  const addProject = useCvBuilderStore((s) => s.addProject);
  const removeProject = useCvBuilderStore((s) => s.removeProject);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [link, setLink] = useState("");
  const [technologies, setTechnologies] = useState("");

  const reset = () => {
    setName("");
    setDescription("");
    setLink("");
    setTechnologies("");
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={{ gap: spacing.md }}>
        {projects.map((item) => (
          <CvListItemRow key={item.id} title={item.name} subtitle={item.technologies.join(", ")} onRemove={() => removeProject(item.id)} />
        ))}

        <AddItemPanel
          label="Add Project"
          disabled={!name}
          onSave={() => {
            addProject({
              name,
              description,
              link,
              technologies: technologies
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean),
            });
            reset();
          }}
        >
          <Input label="Project Name" value={name} onChangeText={setName} />
          <Input label="Description" value={description} onChangeText={setDescription} multiline numberOfLines={3} />
          <Input label="Link" value={link} onChangeText={setLink} autoCapitalize="none" placeholder="https://" />
          <Input label="Technologies" value={technologies} onChangeText={setTechnologies} placeholder="React, TypeScript, Node.js" />
        </AddItemPanel>
      </View>
    </ScrollView>
  );
}
