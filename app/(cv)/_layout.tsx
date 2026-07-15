import { Stack } from "expo-router";

export default function CvLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
      <Stack.Screen name="builder" />
      <Stack.Screen name="templates" />
    </Stack>
  );
}
