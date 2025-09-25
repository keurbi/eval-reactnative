import React from "react";
import {
  View,
  Text,
  Linking,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Contact } from "../types";

export const ContactCard: React.FC<{ contact: Contact }> = ({ contact }) => {
  const callNumber = () => {
    if (contact.telephone) Linking.openURL(`tel:${contact.telephone}`);
  };
  return (
    <View style={styles.card}>
      <Text style={styles.name} numberOfLines={1}>
        {contact.nom}
      </Text>
      {contact.role && (
        <Text style={styles.role} numberOfLines={1}>
          {contact.role}
        </Text>
      )}
      {contact.telephone && (
        <TouchableOpacity onPress={callNumber} style={styles.callBtn}>
          <Text style={styles.callTxt}>Appeler</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default ContactCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 14,
    marginRight: 12,
    marginBottom: 12,
    width: 208,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  name: { color: "#1e293b", fontWeight: "600" },
  role: { marginTop: 2, fontSize: 12, color: "#64748b" },
  callBtn: {
    marginTop: 8,
    backgroundColor: "#dbeafe",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  callTxt: { color: "#1d4ed8", fontSize: 12, fontWeight: "600" },
});
