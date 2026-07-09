import React from "react";
import { View, Text, StyleSheet } from "react-native";

const STATUS_CONFIG = {
  aberto: { label: "Aberto", color: "#dc2626", bg: "#fee2e2" },
  em_andamento: { label: "Em andamento", color: "#d97706", bg: "#fef3c7" },
  concluido: { label: "Concluído", color: "#16a34a", bg: "#dcfce7" },
};

export default function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.aberto;
  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.text, { color: config.color }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  text: {
    fontSize: 12,
    fontWeight: "600",
  },
});
