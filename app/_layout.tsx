import "../global.css";

// ✅ REQUIRED FIRST for Reanimated
import "react-native-reanimated";
import {
  configureReanimatedLogger,
  ReanimatedLogLevel,
} from "react-native-reanimated";

import { Stack } from "expo-router";

// ✅ Disable strict warning (safe)
configureReanimatedLogger({
  level: ReanimatedLogLevel.error,
  strict: false,
});

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
    </Stack>
  );
}
