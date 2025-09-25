import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { Obstacle } from "../types";
import { loadObstacles, saveObstacles } from "../storage/obstacles";
import * as Location from "expo-location";
import { v4 as uuid } from "uuid";

type Props = NativeStackScreenProps<RootStackParamList, "AddObstacle">;

const AddObstacleScreen: React.FC<Props> = ({ navigation }: Props) => {
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [latitude, setLatitude] = useState<string>("");
  const [longitude, setLongitude] = useState<string>("");
  const [requestingLoc, setRequestingLoc] = useState(false);

  const getCurrentLocation = async () => {
    try {
      setRequestingLoc(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission refusée",
          "La localisation est nécessaire pour récupérer votre position."
        );
        return;
      }
      const loc = await Location.getCurrentPositionAsync({});
      setLatitude(loc.coords.latitude.toString());
      setLongitude(loc.coords.longitude.toString());
    } catch (e) {
      Alert.alert("Erreur", "Impossible de récupérer la position.");
    } finally {
      setRequestingLoc(false);
    }
  };

  const save = async () => {
    if (!titre.trim()) {
      Alert.alert("Validation", "Le titre est requis");
      return;
    }
    let lat: number | undefined = undefined;
    let lon: number | undefined = undefined;
    if (latitude) lat = parseFloat(latitude);
    if (longitude) lon = parseFloat(longitude);
    if ((latitude && isNaN(lat!)) || (longitude && isNaN(lon!))) {
      Alert.alert("Validation", "Coordonnées invalides");
      return;
    }
    const list = await loadObstacles();
    const obstacle: Obstacle = {
      id: uuid(),
      titre: titre.trim(),
      description: description.trim() || undefined,
      latitude: lat,
      longitude: lon,
      createdAt: new Date().toISOString(),
    };
    const next = [obstacle, ...list];
    await saveObstacles(next);
    navigation.goBack();
  };

  return (
    <View className="flex-1 bg-slate-50 p-4">
      <View className="mb-4">
        <Text className="text-slate-700 font-medium mb-1">Titre *</Text>
        <TextInput
          value={titre}
          onChangeText={setTitre}
          placeholder="Ex: Feu tricolore à déposer"
          className="bg-white rounded-lg border border-slate-300 px-3 py-2"
        />
      </View>
      <View className="mb-4">
        <Text className="text-slate-700 font-medium mb-1">Description</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Détails opérationnels..."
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
        className="mb-6 bg-sky-100 rounded-lg px-4 py-3 self-start"
      >
        <Text className="text-sky-500 font-medium text-sm">
          {requestingLoc ? "Récupération..." : "Utiliser ma position actuelle"}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={save}
        className="bg-blue-600 rounded-lg px-4 py-4 items-center"
      >
        <Text className="text-white font-semibold">Enregistrer</Text>
      </TouchableOpacity>
    </View>
  );
};

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({});

export default AddObstacleScreen;
