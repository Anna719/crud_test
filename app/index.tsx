import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "@/services/firebase";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { ActivityIndicator } from "react-native";

export default function Index() {
  
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        router.replace("/(app)");
      } else {
        router.replace("/(auth)/sign_in");
      }
      setLoading(false);
    });
  }, []);
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
      </View>
    );
  } else return null;
}
