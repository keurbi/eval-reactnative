import "react-native-gesture-handler";
import "react-native-get-random-values";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Platform, View, Text } from "react-native";
import { enableScreens } from "react-native-screens";
import ErrorBoundary from "./src/components/ErrorBoundary";
import ObstaclesScreen from "./src/screens/ObstaclesScreen";
import AddObstacleScreen from "./src/screens/AddObstacleScreen";
import EditObstacleScreen from "./src/screens/EditObstacleScreen";

export type RootStackParamList = {
  Obstacles: undefined;
  AddObstacle: undefined;
  EditObstacle: { id: string };
};

if (Platform.OS !== "web") {
  try {
    enableScreens();
  } catch {}
}
const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ErrorBoundary>
        <NavigationContainer>
          <StatusBar style="light" />
          <Stack.Navigator screenOptions={{ headerShown: true }}>
            <Stack.Screen
              name="Obstacles"
              component={ObstaclesScreen}
              options={{
                title: "Parcours",
                headerStyle: { backgroundColor: "#0F60C4" },
                headerTintColor: "#fff",
              }}
            />
            <Stack.Screen
              name="AddObstacle"
              component={AddObstacleScreen}
              options={{
                title: "Nouvel obstacle",
                headerStyle: { backgroundColor: "#0F60C4" },
                headerTintColor: "#fff",
              }}
            />
            <Stack.Screen
              name="EditObstacle"
              component={EditObstacleScreen}
              options={{
                title: "Modifier obstacle",
                headerStyle: { backgroundColor: "#0F60C4" },
                headerTintColor: "#fff",
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
        {Platform.OS === "web" && (
          <View style={{ position: "absolute", bottom: 4, right: 8 }}>
            <Text style={{ fontSize: 10, color: "#888" }}>Web mode</Text>
          </View>
        )}
      </ErrorBoundary>
    </GestureHandlerRootView>
  );
}
