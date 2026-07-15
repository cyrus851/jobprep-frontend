import React from "react";
import { View } from "react-native";
import { BaseToastProps } from "react-native-toast-message";
import { CheckCircle2, Info, XCircle } from "lucide-react-native";
import { lightColors, darkColors } from "@theme/colors";
import { Text } from "./Text";

function ToastCard({ text1, text2, type }: BaseToastProps & { type: "success" | "error" | "info" }) {
  const colors = lightColors;
  const iconMap = {
    success: <CheckCircle2 size={20} color={colors.success} />,
    error: <XCircle size={20} color={colors.error} />,
    info: <Info size={20} color={colors.primary} />,
  };

  return (
    <View
      style={{
        width: "92%",
        backgroundColor: colors.text,
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
      }}
    >
      {iconMap[type]}
      <View style={{ flex: 1 }}>
        <Text style={{ color: colors.textInverse, fontFamily: "Inter_600SemiBold" }} variant="body">
          {text1}
        </Text>
        {text2 ? (
          <Text style={{ color: darkColors.textSecondary }} variant="caption">
            {text2}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

export const toastConfig = {
  success: (props: BaseToastProps) => <ToastCard {...props} type="success" />,
  error: (props: BaseToastProps) => <ToastCard {...props} type="error" />,
  info: (props: BaseToastProps) => <ToastCard {...props} type="info" />,
};
