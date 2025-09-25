import * as React from "react";
import { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { Obstacle } from "../types";
import { loadObstacles, saveObstacles } from "../storage/obstacles";
import * as Location from "expo-location";

type Props = NativeStackScreenProps<RootStackParamList, "EditObstacle">;

const EditObstacleScreen: React.FC<Props> = ({ navigation, route }: Props) => {
  const { id } = route.params;
  if (!loaded) {
    return <View className="flex-1 bg-slate-50 p-4" />;
  }

  return (
    <View className="flex-1 bg-slate-50 p-4">
      <View className="mb-4">
        <Text className="text-slate-700 font-medium mb-1">Titre *</Text>
        <TextInput
          value={titre}
          onChangeText={setTitre}
          placeholder="Titre"
          className="bg-white rounded-lg border border-slate-300 px-3 py-2"
        />
      </View>
      <View className="mb-4">
        <Text className="text-slate-700 font-medium mb-1">Description</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Détails..."
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          className="bg-white rounded-lg border border-slate-300 px-3 py-2 min-h-[100px]"
        />
      </View>
      <View className="flex-row gap-4 mb-4">
        <View className="flex-1">
          <Text className="text-slate-700 font-medium mb-1">Latitude</Text>
          <TextInput
            keyboardType="numeric"
            value={latitude}
            onChangeText={setLatitude}
            placeholder="48.8566"
            className="bg-white rounded-lg border border-slate-300 px-3 py-2"
          />
        </View>
        <View className="flex-1">
          <Text className="text-slate-700 font-medium mb-1">Longitude</Text>
          <TextInput
            keyboardType="numeric"
            value={longitude}
            onChangeText={setLongitude}
            placeholder="2.3522"
            className="bg-white rounded-lg border border-slate-300 px-3 py-2"
          />
        </View>
      </View>
      <TouchableOpacity
        disabled={requestingLoc}
        onPress={getCurrentLocation}
        className="mb-6 bg-sky-200 rounded-lg px-4 py-3 self-start"
      >
        <Text className="text-sky-500 font-medium text-sm">
          {requestingLoc ? "Récupération..." : "Utiliser ma position actuelle"}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={save}
        className="bg-blue-600 rounded-lg px-4 py-4 items-center"
      >
        <Text className="text-white font-semibold">Mettre à jour</Text>
      </TouchableOpacity>
    </View>
  );
            backgroundColor: "#fff",
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#cbd5e1",
            paddingHorizontal: 12,
            paddingVertical: 8,
            minHeight: 100,
          }}
        />
      </View>
      <View style={{ flexDirection: "row", gap: 16, marginBottom: 16 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: "#334155", fontWeight: "500", marginBottom: 4 }}>Latitude</Text>
          <TextInput
            keyboardType="numeric"
            value={latitude}
            onChangeText={setLatitude}
            placeholder="48.8566"
            style={{
              backgroundColor: "#fff",
              borderRadius: 8,
              borderWidth: 1,
              borderColor: "#cbd5e1",
              paddingHorizontal: 12,
              paddingVertical: 8,
            }}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: "#334155", fontWeight: "500", marginBottom: 4 }}>Longitude</Text>
          <TextInput
            keyboardType="numeric"
            value={longitude}
            onChangeText={setLongitude}
            placeholder="2.3522"
            style={{
              backgroundColor: "#fff",
              borderRadius: 8,
              borderWidth: 1,
              borderColor: "#cbd5e1",
              paddingHorizontal: 12,
              paddingVertical: 8,
            }}
          />
        </View>
      </View>
      <TouchableOpacity
        disabled={requestingLoc}
        onPress={getCurrentLocation}
        style={{
          marginBottom: 24,
          backgroundColor: "#bae6fd",
          borderRadius: 8,
          paddingHorizontal: 16,
          paddingVertical: 12,
          alignSelf: "flex-start",
        }}
      >
        <Text style={{ color: "#0ea5e9", fontWeight: "500", fontSize: 14 }}>
          {requestingLoc ? "Récupération..." : "Utiliser ma position actuelle"}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={save}
        style={{
          backgroundColor: "#2563eb",
          borderRadius: 8,
          paddingHorizontal: 16,
          paddingVertical: 16,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "600" }}>Mettre à jour</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EditObstacleScreen;
