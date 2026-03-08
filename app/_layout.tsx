import { Stack } from "expo-router";
import { COLORS } from "@/constants/themes";

export default function RootLayout() {
  return <Stack screenOptions={{ 
  headerShown: true,
  headerTitle: "",          // ← no title
  headerBackTitle: "Back",      // ← no "Back" text
  headerShadowVisible: false, // ← no border
  headerStyle: {
    backgroundColor: COLORS.background,  // ← match your background color
  },
  headerTintColor: "#ffffff",    // ← back arrow color
}} />;
}
