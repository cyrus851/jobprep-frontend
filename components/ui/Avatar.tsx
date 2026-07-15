import React from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "@theme/ThemeProvider";
import { initialsFromName } from "@utils/formatters";
import { Text } from "./Text";

interface AvatarProps {
  name: string;
  uri?: string | null;
  size?: number;
  ringColor?: string;
}

export function Avatar({ name, uri, size = 48, ringColor }: AvatarProps) {
  const { colors } = useTheme();

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: ringColor ? 2 : 0,
        borderColor: ringColor,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {uri ? (
        <Image source={{ uri }} style={{ width: size, height: size }} contentFit="cover" transition={200} />
      ) : (
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}
        >
          <Text style={{ color: colors.textInverse, fontSize: size * 0.36, fontFamily: "Inter_700Bold" }}>
            {initialsFromName(name)}
          </Text>
        </LinearGradient>
      )}
    </View>
  );
}
