import { COLORS } from "@/constants/themes";
import { View, Text } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: COLORS.background,
      }}
    >
      <Text style={{ color: "white" }}>Todo List 🎉</Text>
    </View>
  );
}
