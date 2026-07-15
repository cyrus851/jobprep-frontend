import React, { useEffect, useRef, useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { router } from "expo-router";
import Toast from "react-native-toast-message";
import { ChevronLeft } from "lucide-react-native";
import { Screen } from "@components/ui/Screen";
import { Text } from "@components/ui/Text";
import { Button } from "@components/ui/Button";
import { useTheme } from "@theme/ThemeProvider";
import { useResendVerificationCode, useVerifyEmail } from "@hooks/useAuth";
import { APP_CONFIG } from "@constants/config";
import { ROUTES } from "@constants/routes";

export function VerifyEmailScreen() {
  const { colors, spacing, radii } = useTheme();
  const [digits, setDigits] = useState<string[]>(Array(APP_CONFIG.otpLength).fill(""));
  const [secondsLeft, setSecondsLeft] = useState<number>(APP_CONFIG.otpResendSeconds);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  const { mutateAsync: verify, isPending } = useVerifyEmail();
  const { mutateAsync: resend, isPending: isResending } = useResendVerificationCode();

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleChange = (text: string, index: number) => {
    const next = [...digits];
    next[index] = text.slice(-1);
    setDigits(next);
    if (text && index < APP_CONFIG.otpLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const code = digits.join("");

  const handleVerify = async () => {
    try {
      const result = await verify(code);
      if (result.success) {
        router.replace(ROUTES.home as never);
      } else {
        Toast.show({ type: "error", text1: "Invalid code", text2: "Please check the code and try again." });
      }
    } catch {
      Toast.show({ type: "error", text1: "Verification failed" });
    }
  };

  const handleResend = async () => {
    await resend();
    setSecondsLeft(APP_CONFIG.otpResendSeconds);
    Toast.show({ type: "success", text1: "Code resent", text2: "Check your inbox." });
  };

  return (
    <Screen edges={["top", "bottom"]}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={{ marginTop: spacing.md, marginBottom: spacing.xl }}>
        <ChevronLeft size={26} color={colors.text} />
      </Pressable>

      <Text variant="h1">Verify your email</Text>
      <Text variant="body" color="secondary" style={{ marginTop: spacing.xs, marginBottom: spacing["3xl"] }}>
        Enter the {APP_CONFIG.otpLength}-digit code we sent to your email address.
      </Text>

      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: spacing["2xl"] }}>
        {digits.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              inputRefs.current[index] = ref;
            }}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
            keyboardType="number-pad"
            maxLength={1}
            style={{
              width: 48,
              height: 56,
              borderRadius: radii.sm,
              borderWidth: 1.5,
              borderColor: digit ? colors.primary : colors.border,
              textAlign: "center",
              fontSize: 22,
              fontFamily: "Inter_700Bold",
              color: colors.text,
              backgroundColor: colors.surface,
            }}
          />
        ))}
      </View>

      <Button
        label="Verify Email"
        onPress={handleVerify}
        loading={isPending}
        disabled={code.length < APP_CONFIG.otpLength}
      />

      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: spacing["2xl"] }}>
        {secondsLeft > 0 ? (
          <Text variant="body" color="secondary">
            Resend code in {secondsLeft}s
          </Text>
        ) : (
          <Pressable onPress={handleResend} disabled={isResending}>
            <Text variant="bodyMedium" color="primary">
              Resend Code
            </Text>
          </Pressable>
        )}
      </View>
    </Screen>
  );
}
