import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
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
    <View style={{ flex: 1, backgroundColor: "#f8fafc" }}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
        <View style={{ marginBottom: 24 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: "#1e293b",
              marginBottom: 12,
            }}
          >
            Obstacles
          </Text>
          {loading ? (
            <ActivityIndicator />
          ) : obstacles.length === 0 ? (
            <Text style={{ color: "#64748b", fontSize: 14 }}>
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
        <View>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: "#1e293b",
              marginBottom: 12,
            }}
          >
            Contacts utiles
          </Text>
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
        style={[
          {
            position: "absolute",
            bottom: 24,
            right: 24,
            backgroundColor: "#2563eb",
            borderRadius: 9999,
            width: 56,
            height: 56,
            alignItems: "center",
            justifyContent: "center",
            elevation: 6,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
          },
        ]}
      >
        <Text style={{ color: "#fff", fontSize: 28, marginTop: -4 }}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ObstaclesScreen;
