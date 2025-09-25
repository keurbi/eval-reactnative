import * as React from "react";
import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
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
    // Tous les champs obligatoires pour l'édition également
    const missing: string[] = [];
    if (!titre.trim()) missing.push("titre");
    if (!description.trim()) missing.push("description");
    if (!latitude.trim()) missing.push("latitude");
    if (!longitude.trim()) missing.push("longitude");
    if (missing.length) {
      Alert.alert(
        "Validation",
        `Les champs suivants sont obligatoires: ${missing.join(", ")}`
      );
      return;
    }
    let lat: number | undefined = undefined;
    let lon: number | undefined = undefined;
    if (latitude) lat = parseFloat(latitude);
    if (longitude) lon = parseFloat(longitude);
    if (
      (latitude && (isNaN(lat!) || lat! < -90 || lat! > 90)) ||
      (longitude && (isNaN(lon!) || lon! < -180 || lon! > 180))
    ) {
      Alert.alert(
        "Validation",
        "Coordonnées invalides (latitude -90..90, longitude -180..180)"
      );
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
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.fieldBlock}>
        <Text style={styles.label}>Titre *</Text>
        <TextInput
          value={titre}
          onChangeText={setTitre}
          placeholder="Titre"
          style={styles.input}
        />
      </View>
      <View style={styles.fieldBlock}>
        <Text style={styles.label}>Description *</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Détails..."
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          style={[styles.input, styles.textarea]}
        />
      </View>
      <View style={styles.row}>
        <View style={styles.flex1}>
          <Text style={styles.label}>Latitude *</Text>
          <TextInput
            keyboardType="numeric"
            value={latitude}
            onChangeText={setLatitude}
            placeholder="48.8566"
            style={styles.input}
          />
        </View>
        <View style={styles.flex1}>
          <Text style={styles.label}>Longitude *</Text>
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
        style={[styles.locBtn, { backgroundColor: "#bae6fd" }]}
      >
        <Text style={styles.locBtnTxt}>
          {requestingLoc ? "Récupération..." : "Utiliser ma position actuelle"}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={save} style={styles.saveBtn}>
        <Text style={styles.saveTxt}>Mettre à jour</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EditObstacleScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9", padding: 16 },
  fieldBlock: { marginBottom: 16 },
  label: { color: "#334155", fontWeight: "500", marginBottom: 4 },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
  },
  textarea: { minHeight: 100, textAlignVertical: "top" },
  row: { flexDirection: "row", gap: 16, marginBottom: 16 },
  flex1: { flex: 1 },
  locBtn: {
    marginBottom: 24,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignSelf: "flex-start",
    backgroundColor: "#e0f2fe",
  },
  locBtnTxt: { color: "#0ea5e9", fontWeight: "500", fontSize: 14 },
  saveBtn: {
    backgroundColor: "#0F60C4",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  saveTxt: { color: "#fff", fontWeight: "600" },
});
