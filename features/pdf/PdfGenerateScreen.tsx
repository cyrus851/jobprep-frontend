import React, { useEffect } from "react";
import { View } from "react-native";
import { router } from "expo-router";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { FileText } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { useTheme } from "@theme/ThemeProvider";
import { useGenerateCvPdf } from "@hooks/useCv";

export function PdfGenerateScreen({ cvId }: { cvId: string }) {
  const { colors, spacing, radii } = useTheme();
  const { mutateAsync } = useGenerateCvPdf();
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(withTiming(360, { duration: 1600, easing: Easing.linear }), -1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    mutateAsync(cvId).then((result) => {
      if (!cancelled) router.replace(`/(pdf)/success?url=${encodeURIComponent(result.url)}` as never);
    });
    return () => {
      cancelled = true;
    };
  }, [cvId]);

  const spinStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation.value}deg` }] }));

  return (
    <Screen edges={["top", "bottom"]}>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.xl }}>
        <Animated.View
          style={[
            spinStyle,
            {
              width: 96,
              height: 96,
              borderRadius: radii["2xl"],
              borderWidth: 4,
              borderColor: colors.primaryMuted,
              borderTopColor: colors.primary,
              alignItems: "center",
              justifyContent: "center",
            },
          ]}
        >
          <FileText size={36} color={colors.primary} />
        </Animated.View>
        <Text variant="h3">Generating your CV…</Text>
        <Text variant="body" color="secondary" style={{ textAlign: "center" }}>
          This will only take a moment.
        </Text>
      </View>
    </Screen>
  );
}
