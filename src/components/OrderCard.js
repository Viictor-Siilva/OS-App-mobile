import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import StatusBadge from "./StatusBadge";

export default function OrderCard({ order, onPress, onDelete }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.cliente}>{order.cliente}</Text>
        <StatusBadge status={order.status} />
      </View>
      <Text style={styles.equipamento}>{order.equipamento}</Text>
      <Text style={styles.problema} numberOfLines={2}>
        {order.problema}
      </Text>
      <View style={styles.footer}>
        <Text style={styles.data}>
          {new Date(order.criadoEm).toLocaleDateString("pt-BR")}
        </Text>
        <TouchableOpacity onPress={onDelete} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Text style={styles.delete}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  cliente: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1e293b",
  },
  equipamento: {
    fontSize: 14,
    color: "#475569",
    marginBottom: 2,
  },
  problema: {
    fontSize: 13,
    color: "#64748b",
    marginBottom: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  data: {
    fontSize: 12,
    color: "#94a3b8",
  },
  delete: {
    fontSize: 12,
    color: "#dc2626",
    fontWeight: "600",
  },
});
