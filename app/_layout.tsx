import "../global.css";
import React, { useCallback, useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import Toast from "react-native-toast-message";
import { Stack } from "expo-router";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from "@expo-google-fonts/inter";
import { ThemeProvider, useTheme } from "@theme/ThemeProvider";
import { queryClient } from "@config/queryClient";
import { toastConfig } from "@components/ui/ToastConfig";
import { useAuthStore } from "@store/authStore";

SplashScreen.preventAutoHideAsync().catch(() => {});

function RootNavigator() {
  const { colors, isDark } = useTheme();

  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(practice)" options={{ presentation: "card" }} />
        <Stack.Screen name="(cv)" options={{ presentation: "card" }} />
        <Stack.Screen name="(pdf)" options={{ presentation: "card" }} />
        <Stack.Screen name="(profile)" options={{ presentation: "card" }} />
        <Stack.Screen name="(settings)" options={{ presentation: "card" }} />
        <Stack.Screen name="(premium)" options={{ presentation: "modal" }} />
        <Stack.Screen name="(modals)" options={{ presentation: "modal" }} />
      </Stack>
      <Toast config={toastConfig} />
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });
  const hydrate = useAuthStore((s) => s.hydrate);
  const [authReady, setAuthReady] = React.useState(false);

  useEffect(() => {
    hydrate().finally(() => setAuthReady(true));
  }, [hydrate]);

  const appReady = (fontsLoaded || !!fontError) && authReady;

  const onLayoutRootView = useCallback(async () => {
    if (appReady) {
      await SplashScreen.hideAsync();
    }
  }, [appReady]);

  useEffect(() => {
    onLayoutRootView();
  }, [onLayoutRootView]);

  if (!appReady) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <RootNavigator />
          </ThemeProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
