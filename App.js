import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";

import HomeScreen from "./src/screens/HomeScreen";
import FormScreen from "./src/screens/FormScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#1e293b" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "700" },
        }}
      >
        <Stack.Screen
          name="Ordens"
          component={HomeScreen}
          options={{ title: "Ordens de Serviço" }}
        />
        <Stack.Screen
          name="Formulario"
          component={FormScreen}
          options={({ route }) => ({
            title: route.params?.order ? "Editar Ordem" : "Nova Ordem",
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
