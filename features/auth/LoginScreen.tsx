import React from "react";
import { Pressable, View } from "react-native";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { router } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Mail, Lock, ChevronLeft } from "lucide-react-native";
import Toast from "react-native-toast-message";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Input } from "@components/ui/Input";
import { Button } from "@components/ui/Button";
import { useTheme } from "@theme/ThemeProvider";
import { useLogin } from "@hooks/useAuth";
import { loginSchema, LoginFormValues } from "@utils/validation";
import { ROUTES } from "@constants/routes";

export function LoginScreen() {
  const { colors, spacing } = useTheme();
  const { mutateAsync, isPending } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await mutateAsync(values);
      router.replace(ROUTES.home as never);
    } catch {
      Toast.show({ type: "error", text1: "Login failed", text2: "Check your credentials and try again." });
    }
  };

  return (
    <Screen edges={["top", "bottom"]}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Pressable onPress={() => router.back()} hitSlop={12} style={{ marginTop: spacing.md, marginBottom: spacing.xl }}>
            <ChevronLeft size={26} color={colors.text} />
          </Pressable>

          <Animated.View entering={FadeInDown.duration(400)}>
            <Text variant="h1">Welcome back</Text>
            <Text variant="body" color="secondary" style={{ marginTop: spacing.xs, marginBottom: spacing["2xl"] }}>
              Log in to continue your prep journey.
            </Text>
          </Animated.View>

          <View style={{ gap: spacing.lg }}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Email"
                  placeholder="you@example.com"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.email?.message}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  leftIcon={<Mail size={18} color={colors.textSecondary} />}
                />
              )}
            />
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Password"
                  placeholder="••••••••"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.password?.message}
                  isPassword
                  leftIcon={<Lock size={18} color={colors.textSecondary} />}
                />
              )}
            />

            <Pressable onPress={() => router.push("/(auth)/forgot-password" as never)} style={{ alignSelf: "flex-end" }}>
              <Text variant="caption" color="primary" style={{ fontFamily: "Inter_600SemiBold" }}>
                Forgot Password?
              </Text>
            </Pressable>

            <Button label="Login" onPress={handleSubmit(onSubmit)} loading={isPending} style={{ marginTop: spacing.md }} />

            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md, marginVertical: spacing.md }}>
              <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
              <Text variant="caption" color="secondary">
                OR
              </Text>
              <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
            </View>

            <Button label="Continue with Google" variant="outline" onPress={() => {}} />
            <Button label="Continue with Apple" variant="outline" onPress={() => {}} />
          </View>

          <View style={{ flexDirection: "row", justifyContent: "center", marginTop: spacing["2xl"], marginBottom: spacing.xl }}>
            <Text variant="body" color="secondary">
              Don't have an account?{" "}
            </Text>
            <Pressable onPress={() => router.push("/(auth)/register" as never)}>
              <Text variant="bodyMedium" color="primary">
                Sign up
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
