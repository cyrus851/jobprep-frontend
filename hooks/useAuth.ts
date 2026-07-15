import { useMutation } from "@tanstack/react-query";
import { authService } from "@services/api";
import { useAuthStore } from "@store/authStore";
import { LoginFormValues, RegisterFormValues } from "@utils/validation";

export function useLogin() {
  const signIn = useAuthStore((s) => s.signIn);
  return useMutation({
    mutationFn: (values: LoginFormValues) => authService.login(values),
    onSuccess: ({ user, tokens }) => signIn(user, tokens),
  });
}

export function useRegister() {
  const signIn = useAuthStore((s) => s.signIn);
  return useMutation({
    mutationFn: (values: RegisterFormValues) => authService.register(values),
    onSuccess: ({ user, tokens }) => signIn(user, tokens),
  });
}

export function useVerifyEmail() {
  return useMutation({
    mutationFn: (code: string) => authService.verifyEmail(code),
  });
}

export function useResendVerificationCode() {
  return useMutation({
    mutationFn: () => authService.resendVerificationCode(),
  });
}

export function useRequestPasswordReset() {
  return useMutation({
    mutationFn: (email: string) => authService.requestPasswordReset(email),
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (password: string) => authService.resetPassword(password),
  });
}

export function useLogout() {
  const signOut = useAuthStore((s) => s.signOut);
  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => signOut(),
  });
}
