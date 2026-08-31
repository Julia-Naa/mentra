import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Pressable, ScrollView, Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function InfoModal({ visible, onClose, title, children }) {
  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        {/* An inner Pressable with its own onPress claims the touch so a tap
            inside the card doesn't bubble up and also close the modal. */}
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <TouchableOpacity onPress={onClose} hitSlop={10}>
              <Ionicons name="close" size={24} color="#607794" />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
            {children}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export function Paragraph({ children }) {
  return <Text style={styles.paragraph}>{children}</Text>;
}

export function Heading({ children }) {
  return <Text style={styles.heading}>{children}</Text>;
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 640,
    maxHeight: "85%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF2F2",
  },
  title: {
    fontSize: 19,
    fontWeight: "700",
    color: "#172B4D",
  },
  body: {
    paddingHorizontal: 24,
  },
  bodyContent: {
    paddingVertical: 20,
  },
  heading: {
    fontSize: 15,
    fontWeight: "700",
    color: "#172B4D",
    marginTop: 16,
    marginBottom: 6,
  },
  paragraph: {
    fontSize: 14.5,
    lineHeight: 23,
    color: "#4B5B6B",
    marginBottom: 4,
  },
});
