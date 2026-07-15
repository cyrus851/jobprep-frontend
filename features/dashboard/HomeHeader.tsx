import React from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { Bell } from "lucide-react-native";
import { useTheme } from "@theme/ThemeProvider";
import { Text } from "@components/ui/Text";
import { Avatar } from "@components/ui/Avatar";
import { SearchBar } from "@components/ui/SearchBar";
import { User } from "@/types";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

interface HomeHeaderProps {
  user: User | null;
  unreadCount: number;
}

export function HomeHeader({ user, unreadCount }: HomeHeaderProps) {
  const { colors, spacing, radii, shadows } = useTheme();

  return (
    <View style={{ gap: spacing.lg }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <View style={{ flex: 1 }}>
          <Text variant="footnote" color="tertiary">
            {getGreeting()}
          </Text>
          <Text variant="h2" numberOfLines={1}>
            {user?.fullName?.split(" ")[0] ?? "there"} 👋
          </Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
          <Pressable
            onPress={() => router.push("/(modals)/notifications" as never)}
            style={{
              width: 44,
              height: 44,
              borderRadius: radii.full,
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.hairline,
              alignItems: "center",
              justifyContent: "center",
              ...shadows.xs,
            }}
          >
            <Bell size={19} color={colors.text} strokeWidth={1.8} />
            {unreadCount > 0 ? (
              <View
                style={{
                  position: "absolute",
                  top: 7,
                  right: 8,
                  width: 9,
                  height: 9,
                  borderRadius: 5,
                  backgroundColor: colors.error,
                  borderWidth: 1.5,
                  borderColor: colors.surface,
                }}
              />
            ) : null}
          </Pressable>
          <Pressable onPress={() => router.push("/(profile)/edit" as never)}>
            <Avatar name={user?.fullName ?? "User"} uri={user?.avatarUrl} size={44} />
          </Pressable>
        </View>
      </View>

      <Pressable onPress={() => router.push("/(modals)/search" as never)}>
        <View pointerEvents="none">
          <SearchBar value="" onChangeText={() => {}} placeholder="Search questions, CVs..." />
        </View>
      </Pressable>
    </View>
  );
}
