import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Obstacle } from "../types";

interface Props {
  obstacle: Obstacle;
  onDelete: (id: string) => void;
  onPress?: (id: string) => void;
}

const ObstacleItem: React.FC<Props> = ({ obstacle, onDelete, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress?.(obstacle.id)}
      style={styles.card}
    >
      <View style={styles.rowBetween}>
        <View style={styles.flex1}>
          <Text style={styles.title} numberOfLines={2}>
            {obstacle.titre}
          </Text>
          {obstacle.description ? (
            <Text style={styles.desc} numberOfLines={3}>
              {obstacle.description}
            </Text>
          ) : null}
          {obstacle.latitude !== undefined &&
            obstacle.longitude !== undefined && (
              <Text style={styles.coords}>
                Lat: {obstacle.latitude.toFixed(5)} Lon:{" "}
                {obstacle.longitude.toFixed(5)}
              </Text>
            )}
          <Text style={styles.date}>
            Ajouté: {new Date(obstacle.createdAt).toLocaleString()}
          </Text>
        </View>
        <TouchableOpacity
          accessibilityLabel="Supprimer obstacle"
          onPress={() => onDelete(obstacle.id)}
          style={styles.deleteBtn}
        >
          <Text style={styles.deleteTxt}>Suppr.</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default ObstacleItem;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  flex1: { flex: 1, paddingRight: 8 },
  title: { color: "#1e293b", fontWeight: "600", fontSize: 16 },
  desc: { marginTop: 4, fontSize: 12, color: "#64748b" },
  coords: { marginTop: 6, fontSize: 11, color: "#94a3b8" },
  date: { marginTop: 4, fontSize: 10, color: "#94a3b8" },
  deleteBtn: {
    backgroundColor: "#fee2e2",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  deleteTxt: { color: "#dc2626", fontSize: 12, fontWeight: "600" },
});
