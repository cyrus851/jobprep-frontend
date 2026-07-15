import React from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { Edge, SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@theme/ThemeProvider";

interface ScreenProps {
  children: React.ReactNode;
  edges?: Edge[];
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
}

export function Screen({ children, edges = ["top"], style, padded = true }: ScreenProps) {
  const { colors, spacing } = useTheme();

  return (
    <SafeAreaView
      edges={edges}
      style={[
        { flex: 1, backgroundColor: colors.background },
        padded && { paddingHorizontal: spacing["2xl"] },
        style,
      ]}
    >
      <View style={{ flex: 1 }}>{children}</View>
    </SafeAreaView>
  );
}
