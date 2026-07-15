import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import { Input } from "@components/ui/Input";
import { useTheme } from "@theme/ThemeProvider";
import { useCvBuilderStore } from "@store/cvBuilderStore";
import { CvListItemRow } from "../CvListItemRow";
import { AddItemPanel } from "../AddItemPanel";

export function ReferencesStep() {
  const { spacing } = useTheme();
  const references = useCvBuilderStore((s) => s.draft.references);
  const addReference = useCvBuilderStore((s) => s.addReference);
  const removeReference = useCvBuilderStore((s) => s.removeReference);

  const [name, setName] = useState("");
  const [relationship, setRelationship] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const reset = () => {
    setName("");
    setRelationship("");
    setEmail("");
    setPhone("");
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={{ gap: spacing.md }}>
        {references.map((item) => (
          <CvListItemRow key={item.id} title={item.name} subtitle={item.relationship} onRemove={() => removeReference(item.id)} />
        ))}

        <AddItemPanel
          label="Add Reference"
          disabled={!name}
          onSave={() => {
            addReference({ name, relationship, email, phone });
            reset();
          }}
        >
          <Input label="Full Name" value={name} onChangeText={setName} />
          <Input label="Relationship" value={relationship} onChangeText={setRelationship} placeholder="e.g. Former Manager" />
          <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          <Input label="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        </AddItemPanel>
      </View>
    </ScrollView>
  );
}
