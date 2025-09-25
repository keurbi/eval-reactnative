import React from "react";
import { View, Text, Linking, TouchableOpacity } from "react-native";
import { Contact } from "../types";

export const ContactCard: React.FC<{ contact: Contact }> = ({ contact }) => {
  const callNumber = () => {
    if (contact.telephone) Linking.openURL(`tel:${contact.telephone}`);
  };
  return (
    <View className="bg-white p-3 rounded-xl mr-3 mb-3 w-52 border border-slate-200">
      <Text className="text-slate-800 font-semibold" numberOfLines={1}>
        {contact.nom}
      </Text>
      {contact.role && (
        <Text className="text-xs text-slate-500 mt-0.5" numberOfLines={1}>
          {contact.role}
        </Text>
      )}
      {contact.telephone && (
        <TouchableOpacity
          onPress={callNumber}
          className="mt-2 bg-blue-100 py-1.5 px-2.5 rounded-md self-start"
        >
          <Text className="text-blue-700 text-xs font-semibold">Appeler</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default ContactCard;
