import React from "react";
import { View, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BASE_URL } from "../api/config";

// Renders a user's real uploaded photo when avatarUrl is set (resolving the
// backend's relative /uploads/... path against BASE_URL), otherwise falls
// back to the generic person glyph every profile used before avatar upload existed.
export default function Avatar({ avatarUrl, size = 64, iconColor = "#FFFFFF", backgroundColor = "#4CC9C0" }) {
  const uri = avatarUrl ? (avatarUrl.startsWith("http") ? avatarUrl : `${BASE_URL}${avatarUrl}`) : null;

  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: uri ? "transparent" : backgroundColor },
      ]}
    >
      {uri ? (
        <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />
      ) : (
        <Ionicons name="person" size={size * 0.55} color={iconColor} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
});
