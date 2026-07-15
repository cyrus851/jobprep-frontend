import React, { useState } from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, Mail, MailCheck } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Input } from "@components/ui/Input";
import { Button } from "@components/ui/Button";
import { useTheme } from "@theme/ThemeProvider";
import { useRequestPasswordReset } from "@hooks/useAuth";
import { forgotPasswordSchema, ForgotPasswordFormValues } from "@utils/validation";

export function ForgotPasswordScreen() {
  const { colors, spacing, radii } = useTheme();
  const { mutateAsync, isPending } = useRequestPasswordReset();
  const [sent, setSent] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    await mutateAsync(values.email);
    setSent(true);
  };

  if (sent) {
    return (
      <Screen edges={["top", "bottom"]}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.md }}>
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
            <MailCheck size={40} color={colors.success} />
          </View>
          <Text variant="h2" style={{ textAlign: "center" }}>
            Check your inbox
          </Text>
          <Text variant="body" color="secondary" style={{ textAlign: "center" }}>
            We've sent a password reset link to your email address.
          </Text>
          <Button label="Back to Login" onPress={() => router.replace("/(auth)/login" as never)} style={{ marginTop: spacing.lg }} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen edges={["top", "bottom"]}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={{ marginTop: spacing.md, marginBottom: spacing.xl }}>
        <ChevronLeft size={26} color={colors.text} />
      </Pressable>

      <Text variant="h1">Forgot Password?</Text>
      <Text variant="body" color="secondary" style={{ marginTop: spacing.xs, marginBottom: spacing["2xl"] }}>
        Enter your email and we'll send you a reset link.
      </Text>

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

      <Button label="Send Link" onPress={handleSubmit(onSubmit)} loading={isPending} style={{ marginTop: spacing["2xl"] }} />
    </Screen>
  );
}
