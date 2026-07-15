import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import { Input } from "@components/ui/Input";
import { useTheme } from "@theme/ThemeProvider";
import { useCvBuilderStore } from "@store/cvBuilderStore";
import { CvListItemRow } from "../CvListItemRow";
import { AddItemPanel } from "../AddItemPanel";

export function CertificatesStep() {
  const { spacing } = useTheme();
  const certificates = useCvBuilderStore((s) => s.draft.certificates);
  const addCertificate = useCvBuilderStore((s) => s.addCertificate);
  const removeCertificate = useCvBuilderStore((s) => s.removeCertificate);

  const [name, setName] = useState("");
  const [issuer, setIssuer] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [credentialUrl, setCredentialUrl] = useState("");

  const reset = () => {
    setName("");
    setIssuer("");
    setIssueDate("");
    setCredentialUrl("");
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={{ gap: spacing.md }}>
        {certificates.map((item) => (
          <CvListItemRow key={item.id} title={item.name} subtitle={`${item.issuer} · ${item.issueDate}`} onRemove={() => removeCertificate(item.id)} />
        ))}

        <AddItemPanel
          label="Add Certificate"
          disabled={!name || !issuer}
          onSave={() => {
            addCertificate({ name, issuer, issueDate, credentialUrl });
            reset();
          }}
        >
          <Input label="Certificate Name" value={name} onChangeText={setName} />
          <Input label="Issuer" value={issuer} onChangeText={setIssuer} />
          <Input label="Issue Date" value={issueDate} onChangeText={setIssueDate} placeholder="2023" />
          <Input label="Credential URL" value={credentialUrl} onChangeText={setCredentialUrl} autoCapitalize="none" />
        </AddItemPanel>
      </View>
    </ScrollView>
  );
}
