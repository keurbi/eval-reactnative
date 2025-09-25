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
  const [loaded, setLoaded] = useState(false);
  const [all, setAll] = useState<Obstacle[]>([]);
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [latitude, setLatitude] = useState<string>("");
  const [longitude, setLongitude] = useState<string>("");
  const [requestingLoc, setRequestingLoc] = useState(false);

  useEffect(() => {
    (async () => {
      const list = await loadObstacles();
      setAll(list);
      const found = list.find((o) => o.id === id);
      if (!found) {
        Alert.alert("Introuvable", "Obstacle inexistant (supprimé ?)");
        navigation.goBack();
        return;
      }
      setTitre(found.titre);
      setDescription(found.description || "");
      if (found.latitude !== undefined) setLatitude(found.latitude.toString());
      if (found.longitude !== undefined)
        setLongitude(found.longitude.toString());
      setLoaded(true);
    })();
  }, [id, navigation]);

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
    const next = all.map((o) =>
      o.id === id
        ? {
            ...o,
            titre: titre.trim(),
            description: description.trim() || undefined,
            latitude: lat,
            longitude: lon,
          }
        : o
    );
    await saveObstacles(next);
    navigation.goBack();
  };

  if (!loaded) {
    return <View style={{ flex: 1, backgroundColor: "#f8fafc", padding: 16 }} />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#f8fafc", padding: 16 }}>
      <View style={{ marginBottom: 16 }}>
        <Text style={{ color: "#334155", fontWeight: "500", marginBottom: 4 }}>Titre *</Text>
        <TextInput
          value={titre}
          onChangeText={setTitre}
          placeholder="Titre"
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
      <View style={{ marginBottom: 16 }}>
        <Text style={{ color: "#334155", fontWeight: "500", marginBottom: 4 }}>Description</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Détails..."
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          style={{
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
