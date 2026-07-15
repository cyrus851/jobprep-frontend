import React, { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { Camera, ChevronLeft } from "lucide-react-native";
import Toast from "react-native-toast-message";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Input } from "@components/ui/Input";
import { Button } from "@components/ui/Button";
import { Avatar } from "@components/ui/Avatar";
import { useTheme } from "@theme/ThemeProvider";
import { useAuthStore } from "@store/authStore";
import { useUpdateProfile } from "@hooks/useProfile";

export function EditProfileScreen() {
  const { colors, spacing, radii } = useTheme();
  const user = useAuthStore((s) => s.user);
  const { mutateAsync, isPending } = useUpdateProfile();

  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [headline, setHeadline] = useState(user?.headline ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(user?.avatarUrl ?? null);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Toast.show({ type: "error", text1: "Permission needed", text2: "Enable photo access in settings." });
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.8, allowsEditing: true, aspect: [1, 1] });
    if (!result.canceled) setAvatarUrl(result.assets[0].uri);
  };

  const handleSave = async () => {
    await mutateAsync({ fullName, headline, bio, avatarUrl });
    Toast.show({ type: "success", text1: "Profile updated" });
    router.back();
  };

  return (
    <Screen edges={["top", "bottom"]}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={{ marginTop: spacing.md, marginBottom: spacing.xl }}>
        <ChevronLeft size={26} color={colors.text} />
      </Pressable>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing.xl }}>
        <Text variant="h1" style={{ marginBottom: spacing["2xl"] }}>
          Edit Profile
        </Text>

        <View style={{ alignItems: "center", marginBottom: spacing["2xl"] }}>
          <Pressable onPress={pickImage} style={{ position: "relative" }}>
            <Avatar name={fullName || "User"} uri={avatarUrl} size={96} />
            <View
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: 32,
                height: 32,
                borderRadius: radii.full,
                backgroundColor: colors.primary,
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 2,
                borderColor: colors.background,
              }}
            >
              <Camera size={16} color="#FFFFFF" />
            </View>
          </Pressable>
        </View>

        <View style={{ gap: spacing.lg }}>
          <Input label="Full Name" value={fullName} onChangeText={setFullName} />
          <Input label="Headline" value={headline} onChangeText={setHeadline} placeholder="e.g. Aspiring Full-Stack Developer" />
          <Input label="Bio" value={bio} onChangeText={setBio} multiline numberOfLines={4} />
        </View>

        <Button label="Save Changes" onPress={handleSave} loading={isPending} style={{ marginTop: spacing["2xl"] }} />
      </ScrollView>
    </Screen>
  );
}
