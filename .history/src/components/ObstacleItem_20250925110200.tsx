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
      <View style={styles.topRow}>
        <View style={styles.left}>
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
          <Text style={styles.meta}>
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

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  left: { flex: 1, paddingRight: 8 },
  title: { fontSize: 16, fontWeight: "600", color: "#1e293b" },
  desc: { fontSize: 12, color: "#64748b", marginTop: 4 },
  coords: { fontSize: 11, color: "#94a3b8", marginTop: 6 },
  meta: { fontSize: 10, color: "#94a3b8", marginTop: 4 },
  deleteBtn: {
    backgroundColor: "#fee2e2",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  deleteTxt: { color: "#dc2626", fontSize: 12, fontWeight: "600" },
});

export default ObstacleItem;
