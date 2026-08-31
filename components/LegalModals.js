import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import InfoModal, { Heading, Paragraph } from "./InfoModal";
import { FAQ_ITEMS, TermsContent, PrivacyContent } from "../data/legalContent";

export function TermsModal({ visible, onClose }) {
  return (
    <InfoModal visible={visible} onClose={onClose} title="Terms of Service">
      {TermsContent().map((section) => (
        <View key={section.heading}>
          <Heading>{section.heading}</Heading>
          <Paragraph>{section.body}</Paragraph>
        </View>
      ))}
    </InfoModal>
  );
}

export function PrivacyModal({ visible, onClose }) {
  return (
    <InfoModal visible={visible} onClose={onClose} title="Privacy Policy">
      {PrivacyContent().map((section) => (
        <View key={section.heading}>
          <Heading>{section.heading}</Heading>
          <Paragraph>{section.body}</Paragraph>
        </View>
      ))}
    </InfoModal>
  );
}

export function FAQModal({ visible, onClose }) {
  const [openId, setOpenId] = useState(null);
  return (
    <InfoModal visible={visible} onClose={onClose} title="Frequently Asked Questions">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <TouchableOpacity
            key={item.id}
            style={styles.item}
            activeOpacity={0.7}
            onPress={() => setOpenId(isOpen ? null : item.id)}
          >
            <View style={styles.itemRow}>
              <Text style={styles.question}>{item.question}</Text>
              <Ionicons name={isOpen ? "remove-outline" : "add-outline"} size={20} color="#4CC9C0" />
            </View>
            {isOpen && <Text style={styles.answer}>{item.answer}</Text>}
          </TouchableOpacity>
        );
      })}
    </InfoModal>
  );
}

const styles = StyleSheet.create({
  item: {
    borderBottomWidth: 1,
    borderBottomColor: "#EEF2F2",
    paddingVertical: 14,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  question: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: "600",
    color: "#172B4D",
    marginRight: 12,
  },
  answer: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 21,
    color: "#6B7280",
  },
});
