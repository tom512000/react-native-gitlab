import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import Title from "../../src/component/Title";
import ProjectsList from "../../src/component/ProjectsList";
import Pagination from "../../src/component/Pagination";
import { useProjects } from "../../src/hook/useProjects";

export default function Projects() {
  const { projects, loading, page, setPage, total } = useProjects();

  if (loading) {
    return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  }

  return (
    <View style={styles.container}>
      <Title />
      <ProjectsList data={projects} />
      <Pagination page={page} total={total} onChange={setPage} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
