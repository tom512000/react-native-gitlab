import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useAuth } from "../provider/AuthProvider";
import { useUser } from "../provider/UserProvider";

export default function Title() {
  const { logout } = useAuth();
  const { user } = useUser();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>GitLab Manager</Text>
      <Text>Bonjour, {user?.name}</Text>
      <Button title="Déconnexion" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
