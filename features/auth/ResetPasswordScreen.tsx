import React, { useState } from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Animated, { ZoomIn } from "react-native-reanimated";
import { CheckCircle2, Lock } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Input } from "@components/ui/Input";
import { Button } from "@components/ui/Button";
import { useTheme } from "@theme/ThemeProvider";
import { useResetPassword } from "@hooks/useAuth";
import { resetPasswordSchema, ResetPasswordFormValues } from "@utils/validation";

export function ResetPasswordScreen() {
  const { colors, spacing, radii } = useTheme();
  const { mutateAsync, isPending } = useResetPassword();
  const [success, setSuccess] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSubmit = async (values: ResetPasswordFormValues) => {
    await mutateAsync(values.password);
    setSuccess(true);
  };

  if (success) {
    return (
      <Screen edges={["top", "bottom"]}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.md }}>
          <Animated.View entering={ZoomIn.springify().duration(500)}>
            <View
              style={{
                width: 88,
                height: 88,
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
            Password reset
          </Text>
          <Text variant="body" color="secondary" style={{ textAlign: "center" }}>
            Your password has been updated successfully.
          </Text>
          <Button label="Back to Login" onPress={() => router.replace("/(auth)/login" as never)} style={{ marginTop: spacing.lg }} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen edges={["top", "bottom"]}>
      <Text variant="h1" style={{ marginTop: spacing.md }}>
        Set a new password
      </Text>
      <Text variant="body" color="secondary" style={{ marginTop: spacing.xs, marginBottom: spacing["2xl"] }}>
        Choose a strong password you haven't used before.
      </Text>

      <View style={{ gap: spacing.lg }}>
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="New Password"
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
      </View>

      <Button label="Reset Password" onPress={handleSubmit(onSubmit)} loading={isPending} style={{ marginTop: spacing["2xl"] }} />
    </Screen>
  );
}
