import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useAuth } from "../src/provider/AuthProvider";
import { useRouter } from "expo-router";

export default function Home() {
  const { isAuthenticated, login } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (isAuthenticated) {
      router.replace("(stack)/projects");
    }
  }, [isAuthenticated]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue dans GitLab Manager</Text>
      <Button title="Se connecter" onPress={login} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});
