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

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginRight: 12,
    marginBottom: 12,
    width: 208,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  name: { fontWeight: "600", color: "#1e293b" },
  role: { fontSize: 12, color: "#64748b", marginTop: 2 },
  callBtn: {
    marginTop: 8,
    backgroundColor: "#dbeafe",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  callTxt: { color: "#1d4ed8", fontSize: 12, fontWeight: "600" },
});

export default ContactCard;
