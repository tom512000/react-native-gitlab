import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useProjectDetails } from "../../../src/hook/useProjectDetails";
import ProjectDetails from "../../../src/component/ProjectDetails";

export default function Detail() {
  const { id } = useLocalSearchParams();
  const { project, loading } = useProjectDetails(id);

  if (loading) {
    return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  }

  return (
    <View style={styles.container}>
      <ProjectDetails project={project} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
