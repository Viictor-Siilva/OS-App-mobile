import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";
import { addOrder, updateOrder } from "../storage/ordersStorage";

const STATUS_OPTIONS = [
  { value: "aberto", label: "Aberto" },
  { value: "em_andamento", label: "Em andamento" },
  { value: "concluido", label: "Concluído" },
];

export default function FormScreen({ route, navigation }) {
  const editingOrder = route.params?.order;

  const [cliente, setCliente] = useState(editingOrder?.cliente || "");
  const [equipamento, setEquipamento] = useState(editingOrder?.equipamento || "");
  const [problema, setProblema] = useState(editingOrder?.problema || "");
  const [status, setStatus] = useState(editingOrder?.status || "aberto");

  async function handleSave() {
    if (!cliente.trim() || !equipamento.trim() || !problema.trim()) {
      Alert.alert("Campos obrigatórios", "Preencha cliente, equipamento e problema.");
      return;
    }

    if (editingOrder) {
      await updateOrder(editingOrder.id, {
        cliente: cliente.trim(),
        equipamento: equipamento.trim(),
        problema: problema.trim(),
        status,
      });
    } else {
      await addOrder({
        id: uuidv4(),
        cliente: cliente.trim(),
        equipamento: equipamento.trim(),
        problema: problema.trim(),
        status,
        criadoEm: new Date().toISOString(),
      });
    }

    navigation.goBack();
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.label}>Cliente</Text>
        <TextInput
          style={styles.input}
          value={cliente}
          onChangeText={setCliente}
          placeholder="Nome do cliente"
        />

        <Text style={styles.label}>Equipamento</Text>
        <TextInput
          style={styles.input}
          value={equipamento}
          onChangeText={setEquipamento}
          placeholder="Ex: Notebook Dell Inspiron"
        />

        <Text style={styles.label}>Problema relatado</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={problema}
          onChangeText={setProblema}
          placeholder="Descreva o problema"
          multiline
          numberOfLines={4}
        />

        <Text style={styles.label}>Status</Text>
        <View style={styles.statusRow}>
          {STATUS_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.statusOption,
                status === option.value && styles.statusOptionSelected,
              ]}
              onPress={() => setStatus(option.value)}
            >
              <Text
                style={[
                  styles.statusOptionText,
                  status === option.value && styles.statusOptionTextSelected,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>
            {editingOrder ? "Salvar alterações" : "Criar ordem de serviço"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginTop: 16,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: "#0f172a",
  },
  textArea: {
    height: 90,
    textAlignVertical: "top",
  },
  statusRow: {
    flexDirection: "row",
    gap: 8,
  },
  statusOption: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#cbd5e1",
  },
  statusOptionSelected: {
    backgroundColor: "#1e293b",
    borderColor: "#1e293b",
  },
  statusOptionText: {
    fontSize: 13,
    color: "#334155",
  },
  statusOptionTextSelected: {
    color: "#fff",
    fontWeight: "600",
  },
  saveButton: {
    marginTop: 32,
    backgroundColor: "#1e293b",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
});
