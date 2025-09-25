import 'react-native-gesture-handler';
import 'react-native-get-random-values';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import ObstaclesScreen from "./src/screens/ObstaclesScreen";
import AddObstacleScreen from "./src/screens/AddObstacleScreen";
import EditObstacleScreen from "./src/screens/EditObstacleScreen";

export type RootStackParamList = {
  Obstacles: undefined;
  AddObstacle: undefined;
  EditObstacle: { id: string };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
  <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator>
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
  );
}
