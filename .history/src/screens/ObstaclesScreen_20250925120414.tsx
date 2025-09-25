import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { Obstacle } from "../types";
import { loadObstacles, saveObstacles } from "../storage/obstacles";
import ObstacleItem from "../components/ObstacleItem";
import { CONTACTS } from "../constants/contacts";
import ContactCard from "../components/ContactCard";

type Props = NativeStackScreenProps<RootStackParamList, "Obstacles">;

const ObstaclesScreen: React.FC<Props> = ({ navigation }) => {
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const data = await loadObstacles();
    setObstacles(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", refresh);
    refresh();
    return unsubscribe;
  }, [navigation, refresh]);

  const handleDelete = async (id: string) => {
    const next = obstacles.filter((o) => o.id !== id);
    setObstacles(next);
    await saveObstacles(next);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.block}>
          <Text style={styles.blockTitle}>Obstacles</Text>
          {loading ? (
            <ActivityIndicator />
          ) : obstacles.length === 0 ? (
            <Text style={styles.empty}>
              Aucun obstacle pour le moment. Ajoutez-en avec le bouton +.
            </Text>
          ) : (
            <FlatList
              data={obstacles}
              keyExtractor={(o) => o.id}
              renderItem={({ item }) => (
                <ObstacleItem
                  obstacle={item}
                  onDelete={handleDelete}
                  onPress={(id) => navigation.navigate("EditObstacle", { id })}
                />
              )}
              scrollEnabled={false}
            />
          )}
        </View>
        <View style={styles.block}>
          <Text style={styles.blockTitle}>Contacts utiles</Text>
          <FlatList
            data={CONTACTS}
            keyExtractor={(c) => c.id}
            horizontal
            renderItem={({ item }) => <ContactCard contact={item} />}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      </ScrollView>
      <TouchableOpacity
        accessibilityLabel="Ajouter un obstacle"
        onPress={() => navigation.navigate("AddObstacle")}
        style={styles.fab}
      >
        <Text style={styles.fabPlus}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ObstaclesScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9" },
  scrollContent: { padding: 16, paddingBottom: 120 },
  block: { marginBottom: 24 },
  blockTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: 12,
  },
  empty: { color: "#64748b", fontSize: 14 },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    backgroundColor: "#0F60C4",
    borderRadius: 56,
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 6,
  },
  fabPlus: { color: "#fff", fontSize: 28, marginTop: -4 },
});
