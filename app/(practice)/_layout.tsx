import { Stack } from "expo-router";

export default function PracticeLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
      <Stack.Screen name="setup" />
      <Stack.Screen name="session" options={{ gestureEnabled: false }} />
      <Stack.Screen name="feedback" options={{ gestureEnabled: false }} />
      <Stack.Screen name="question/[id]" />
    </Stack>
  );
}
