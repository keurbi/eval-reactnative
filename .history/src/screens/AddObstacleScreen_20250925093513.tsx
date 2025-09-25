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
    <View style={styles.container}>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Titre *</Text>
        <TextInput
          value={titre}
          onChangeText={setTitre}
          placeholder="Ex: Feu tricolore à déposer"
          style={styles.input}
        />
      </View>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Description</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Détails opérationnels..."
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          style={[styles.input, styles.textArea]}
        />
      </View>
      <View style={styles.row}>
        <View style={styles.flex}>
          <Text style={styles.label}>Latitude</Text>
          <TextInput
            keyboardType="numeric"
            value={latitude}
            onChangeText={setLatitude}
            placeholder="48.8566"
            style={styles.input}
          />
        </View>
        <View style={styles.flex}>
          <Text style={styles.label}>Longitude</Text>
          <TextInput
            keyboardType="numeric"
            value={longitude}
            onChangeText={setLongitude}
            placeholder="2.3522"
            style={styles.input}
          />
        </View>
      </View>
      <TouchableOpacity
        disabled={requestingLoc}
        onPress={getCurrentLocation}
        style={styles.locationButton}
      >
        <Text style={styles.locationButtonText}>
          {requestingLoc ? "Récupération..." : "Utiliser ma position actuelle"}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={save}
        style={styles.saveButton}
      >
        <Text style={styles.saveButtonText}>Enregistrer</Text>
      </TouchableOpacity>
    </View>
  );
};

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc", // slate-50
    padding: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    color: "#334155", // slate-700
    fontWeight: "500",
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#cbd5e1", // slate-300
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  textArea: {
    minHeight: 100,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  flex: {
    flex: 1,
    marginRight: 8,
  },
  locationButton: {
    marginBottom: 24,
    backgroundColor: "#f1f5f9", // accent/20
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignSelf: "flex-start",
  },
  locationButtonText: {
    color: "#0ea5e9", // accent
    fontWeight: "500",
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: "#2563eb", // primary
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
});

export default AddObstacleScreen;
