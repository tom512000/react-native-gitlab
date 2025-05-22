import React from "react";
import { View, Button, Text, StyleSheet } from "react-native";

export default function Pagination({ page, total, onChange }) {
  const maxPage = Math.ceil(total / 20);

  return (
    <View style={styles.container}>
      <Button
        disabled={page <= 1}
        title="Prev"
        onPress={() => onChange(page - 1)}
      />
      <Text>
        {page} / {maxPage}
      </Text>
      <Button
        disabled={page >= maxPage}
        title="Next"
        onPress={() => onChange(page + 1)}
      />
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
});
