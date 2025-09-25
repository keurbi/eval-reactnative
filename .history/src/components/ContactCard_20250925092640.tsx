import React from "react";
import { View, Text, Linking, TouchableOpacity } from "react-native";
import { Contact } from "../types";

export const ContactCard: React.FC<{ contact: Contact }> = ({ contact }) => {
  const callNumber = () => {
    if (contact.telephone) Linking.openURL(`tel:${contact.telephone}`);
  };
  return (
    <View className="bg-white p-3 rounded-lg mr-3 mb-3 w-52 border border-slate-200">
      <Text className="font-semibold text-slate-800" numberOfLines={1}>
        {contact.nom}
      </Text>
      {contact.role && (
        <Text className="text-xs text-slate-500" numberOfLines={1}>
          {contact.role}
        </Text>
      )}
      {contact.telephone && (
        <TouchableOpacity
          onPress={callNumber}
          className="mt-2 bg-primary/10 rounded py-1 px-2 self-start"
        >
          <Text className="text-primary text-xs font-medium">Appeler</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default ContactCard;
