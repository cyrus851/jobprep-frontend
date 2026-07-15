import React from "react";
import { Linking, Share, View } from "react-native";
import { router } from "expo-router";
import Animated, { ZoomIn } from "react-native-reanimated";
import { CheckCircle2, Download, ExternalLink, History, Share2 } from "lucide-react-native";
import Toast from "react-native-toast-message";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Button } from "@components/ui/Button";
import { useTheme } from "@theme/ThemeProvider";

export function PdfSuccessScreen({ url }: { url: string }) {
  const { colors, spacing, radii } = useTheme();

  return (
    <Screen edges={["top", "bottom"]}>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.md }}>
        <Animated.View entering={ZoomIn.springify().duration(500)}>
          <View
            style={{
              width: 96,
              height: 96,
              borderRadius: radii["2xl"],
              backgroundColor: colors.successMuted,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CheckCircle2 size={44} color={colors.success} />
          </View>
        </Animated.View>
        <Text variant="h2" style={{ textAlign: "center" }}>
          Your CV is ready!
        </Text>
        <Text variant="body" color="secondary" style={{ textAlign: "center", marginBottom: spacing.xl }}>
          Your professional CV has been generated successfully.
        </Text>

        <View style={{ gap: spacing.md, alignSelf: "stretch" }}>
          <Button
            label="Open PDF"
            icon={<ExternalLink size={18} color="#FFFFFF" />}
            onPress={() => Linking.openURL(url).catch(() => Toast.show({ type: "info", text1: "Preview unavailable in demo mode" }))}
          />
          <Button
            label="Download PDF"
            variant="outline"
            icon={<Download size={18} color={colors.primary} />}
            onPress={() => Toast.show({ type: "success", text1: "Download started", text2: "Saved to your device." })}
          />
          <Button
            label="Share PDF"
            variant="outline"
            icon={<Share2 size={18} color={colors.primary} />}
            onPress={() => Share.share({ message: "Check out my CV!", url })}
          />
        </View>
      </View>

      <Button
        label="View PDF History"
        variant="ghost"
        icon={<History size={18} color={colors.text} />}
        onPress={() => router.replace("/(tabs)/cv" as never)}
      />
    </Screen>
  );
}
