import React from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Animated, { FadeInDown } from "react-native-reanimated";
import { ChevronLeft, Lock, Mail, User as UserIcon } from "lucide-react-native";
import Toast from "react-native-toast-message";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Input } from "@components/ui/Input";
import { Button } from "@components/ui/Button";
import { useTheme } from "@theme/ThemeProvider";
import { useRegister } from "@hooks/useAuth";
import { registerSchema, RegisterFormValues } from "@utils/validation";

export function RegisterScreen() {
  const { colors, spacing } = useTheme();
  const { mutateAsync, isPending } = useRegister();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await mutateAsync(values);
      router.push("/(auth)/verify-email" as never);
    } catch {
      Toast.show({ type: "error", text1: "Registration failed", text2: "Please try again." });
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
            <Text variant="h1">Create your account</Text>
            <Text variant="body" color="secondary" style={{ marginTop: spacing.xs, marginBottom: spacing["2xl"] }}>
              Start practicing and land your dream job.
            </Text>
          </Animated.View>

          <View style={{ gap: spacing.lg }}>
            <Controller
              control={control}
              name="fullName"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Full Name"
                  placeholder="Alex Johnson"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.fullName?.message}
                  leftIcon={<UserIcon size={18} color={colors.textSecondary} />}
                />
              )}
            />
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
                  placeholder="At least 8 characters"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.password?.message}
                  isPassword
                  leftIcon={<Lock size={18} color={colors.textSecondary} />}
                />
              )}
            />
            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Confirm Password"
                  placeholder="Re-enter your password"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.confirmPassword?.message}
                  isPassword
                  leftIcon={<Lock size={18} color={colors.textSecondary} />}
                />
              )}
            />

            <Button
              label="Create Account"
              onPress={handleSubmit(onSubmit)}
              loading={isPending}
              style={{ marginTop: spacing.md }}
            />
          </View>

          <View style={{ flexDirection: "row", justifyContent: "center", marginTop: spacing["2xl"], marginBottom: spacing.xl }}>
            <Text variant="body" color="secondary">
              Already have an account?{" "}
            </Text>
            <Pressable onPress={() => router.push("/(auth)/login" as never)}>
              <Text variant="bodyMedium" color="primary">
                Login
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
