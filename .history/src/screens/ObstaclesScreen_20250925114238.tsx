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
    <View className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
        <View className="mb-6">
          <Text className="text-[20px] font-semibold text-slate-800 mb-3">
            Obstacles
          </Text>
          {loading ? (
            <ActivityIndicator />
          ) : obstacles.length === 0 ? (
            <Text className="text-slate-500 text-sm">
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
          <Text className="text-[20px] font-semibold text-slate-800 mb-3">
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
        className="absolute bottom-6 right-6 bg-blue-600 rounded-full w-14 h-14 items-center justify-center"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
          elevation: 6,
        }}
      >
        <Text className="text-white text-[28px] mt-[-4px]">+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ObstaclesScreen;
