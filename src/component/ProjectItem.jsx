import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function ProjectItem({ project }) {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.push(`/detail/${project.id}`)}
      style={styles.item}
    >
      <Text style={styles.name}>{project.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  name: {
    fontSize: 16,
  },
});
