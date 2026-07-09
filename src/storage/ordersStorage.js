import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@ordens_servico:lista";

/**
 * Estrutura de uma Ordem de Serviço:
 * {
 *   id: string,
 *   cliente: string,
 *   equipamento: string,
 *   problema: string,
 *   status: "aberto" | "em_andamento" | "concluido",
 *   criadoEm: string (ISO date)
 * }
 */

export async function getOrders() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("Erro ao carregar ordens de serviço:", error);
    return [];
  }
}

export async function saveOrders(orders) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    return true;
  } catch (error) {
    console.error("Erro ao salvar ordens de serviço:", error);
    return false;
  }
}

export async function addOrder(order) {
  const orders = await getOrders();
  const updated = [order, ...orders];
  await saveOrders(updated);
  return updated;
}

export async function updateOrder(id, changes) {
  const orders = await getOrders();
  const updated = orders.map((o) => (o.id === id ? { ...o, ...changes } : o));
  await saveOrders(updated);
  return updated;
}

export async function deleteOrder(id) {
  const orders = await getOrders();
  const updated = orders.filter((o) => o.id !== id);
  await saveOrders(updated);
  return updated;
}
