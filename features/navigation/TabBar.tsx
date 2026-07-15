import React from "react";
import { Pressable, View } from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import Animated, { Layout, useAnimatedStyle, withSpring } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { FileText, Home, History, MessagesSquare, User } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "@components/ui/Text";

const ICONS: Record<string, React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>> = {
  home: Home,
  practice: MessagesSquare,
  cv: FileText,
  history: History,
  profile: User,
};

export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { colors, radii, spacing, shadows, isDark } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        position: "absolute",
        left: spacing.xl,
        right: spacing.xl,
        bottom: insets.bottom + spacing.sm,
        borderRadius: radii.full,
        overflow: "hidden",
        ...shadows.lg,
      }}
    >
      <BlurView intensity={70} tint={isDark ? "dark" : "light"}>
        <View
          style={{
            flexDirection: "row",
            backgroundColor: isDark ? "rgba(15, 23, 42, 0.55)" : "rgba(255, 255, 255, 0.7)",
            paddingVertical: spacing.sm,
            paddingHorizontal: spacing.md,
            justifyContent: "space-around",
            borderWidth: 1,
            borderColor: colors.hairline,
            borderRadius: radii.full,
          }}
        >
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;
            const Icon = ICONS[route.name] ?? Home;
            const label = (options.title ?? route.name) as string;

            const onPress = () => {
              Haptics.selectionAsync();
              const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                style={{ alignItems: "center", justifyContent: "center", paddingVertical: spacing.sm }}
              >
                <TabItem focused={isFocused} icon={Icon} label={label} />
              </Pressable>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

function TabItem({
  focused,
  icon: Icon,
  label,
}: {
  focused: boolean;
  icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  label: string;
}) {
  const { colors, radii, spacing } = useTheme();

  const pillStyle = useAnimatedStyle(() => ({
    width: withSpring(focused ? 100 : 40, { damping: 19, stiffness: 240 }),
  }));

  return (
    <Animated.View
      layout={Layout}
      style={[
        pillStyle,
        {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          height: 40,
          borderRadius: radii.full,
          backgroundColor: focused ? colors.primary : "transparent",
          gap: spacing.xs,
        },
      ]}
    >
      <Icon size={19} color={focused ? colors.textInverse : colors.textSecondary} strokeWidth={focused ? 2.2 : 1.8} />
      {focused ? (
        <Text
          variant="footnote"
          numberOfLines={1}
          style={{ color: colors.textInverse, fontFamily: "Inter_600SemiBold" }}
        >
          {label}
        </Text>
      ) : null}
    </Animated.View>
  );
}
