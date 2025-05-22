import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Linking,
  Button,
  ScrollView,
} from "react-native";

export default function ProjectDetails({ project }) {
  const formatDate = (iso) =>
    new Date(iso).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{project.name_with_namespace}</Text>
      {project.description ? (
        <Text style={styles.description}>{project.description}</Text>
      ) : null}

      <View style={styles.section}>
        <Text style={styles.label}>Visibilité :</Text>
        <Text style={styles.value}>{project.visibility}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Branche par défaut :</Text>
        <Text style={styles.value}>{project.default_branch}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Dernière activité :</Text>
        <Text style={styles.value}>{formatDate(project.last_activity_at)}</Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{project.star_count}</Text>
          <Text style={styles.statLabel}>⭐ Stars</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{project.forks_count}</Text>
          <Text style={styles.statLabel}>🍴 Forks</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{project.open_issues_count}</Text>
          <Text style={styles.statLabel}>🐞 Issues</Text>
        </View>
      </View>

      <View style={styles.links}>
        <Button
          title="Ouvrir sur GitLab"
          onPress={() => Linking.openURL(project.web_url)}
        />
        <Button
          title="Clone HTTP"
          onPress={() => Linking.openURL(project.http_url_to_repo)}
        />
        <Button
          title="Clone SSH"
          onPress={() => Linking.openURL(project.ssh_url_to_repo)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    fontStyle: "italic",
    marginBottom: 12,
    color: "#555",
  },
  section: {
    flexDirection: "row",
    marginBottom: 6,
  },
  label: {
    fontWeight: "600",
    width: 140,
  },
  value: {
    flex: 1,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 16,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "700",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
  },
  links: {
    marginTop: 20,
    flexDirection: "column",
    gap: 8,
  },
});
