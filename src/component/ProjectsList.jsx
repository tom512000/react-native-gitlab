import React from "react";
import { FlatList } from "react-native";
import ProjectItem from "./ProjectItem";

export default function ProjectsList({ data }) {
  return (
    <FlatList
      data={data}
      keyExtractor={(i) => i.id.toString()}
      renderItem={({ item }) => <ProjectItem project={item} />}
    />
  );
}
