import React from "react";
import { View } from "react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Modal } from "./Modal";
import { Text } from "./Text";
import { Button } from "./Button";

interface AlertDialogProps {
  visible: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function AlertDialog({
  visible,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
  onConfirm,
  onCancel,
}: AlertDialogProps) {
  const { spacing } = useTheme();

  return (
    <Modal visible={visible} onClose={onCancel} position="center">
      <View style={{ gap: spacing.sm }}>
        <Text variant="h3">{title}</Text>
        {description ? (
          <Text variant="body" color="secondary">
            {description}
          </Text>
        ) : null}
        <View style={{ flexDirection: "row", gap: spacing.md, marginTop: spacing.lg }}>
          <Button label={cancelLabel} variant="outline" onPress={onCancel} style={{ flex: 1 }} />
          <Button
            label={confirmLabel}
            variant={destructive ? "danger" : "primary"}
            onPress={onConfirm}
            style={{ flex: 1 }}
          />
        </View>
      </View>
    </Modal>
  );
}
