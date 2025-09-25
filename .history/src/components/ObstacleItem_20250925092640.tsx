import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Obstacle } from "../types";

interface Props {
  obstacle: Obstacle;
  onDelete: (id: string) => void;
  onPress?: (id: string) => void;
}

export const ObstacleItem: React.FC<Props> = ({
  obstacle,
  onDelete,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress?.(obstacle.id)}
      className="bg-white rounded-lg p-4 mb-3 shadow-sm border border-slate-200"
    >
      <View className="flex-row justify-between items-start">
        <View className="flex-1 pr-2">
          <Text
            className="text-base font-semibold text-slate-800"
            numberOfLines={2}
          >
            {obstacle.titre}
          </Text>
          {obstacle.description ? (
            <Text className="text-xs text-slate-500 mt-1" numberOfLines={3}>
              {obstacle.description}
            </Text>
          ) : null}
          {obstacle.latitude !== undefined &&
            obstacle.longitude !== undefined && (
              <Text className="text-[11px] text-slate-400 mt-2">
                Lat: {obstacle.latitude.toFixed(5)} Lon:{" "}
                {obstacle.longitude.toFixed(5)}
              </Text>
            )}
          <Text className="text-[10px] text-slate-400 mt-1">
            Ajouté: {new Date(obstacle.createdAt).toLocaleString()}
          </Text>
        </View>
        <TouchableOpacity
          accessibilityLabel="Supprimer obstacle"
          onPress={() => onDelete(obstacle.id)}
          className="px-2 py-1 bg-red-100 rounded"
        >
          <Text className="text-red-600 text-xs font-medium">Suppr.</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default ObstacleItem;
