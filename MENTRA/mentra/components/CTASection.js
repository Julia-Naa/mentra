import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CTASection({onSignup}) {
  return (
    <View style={styles.container}>
      
      {/* Decorative Circle */}
      <View style={styles.decorativeCircle} />

      <View style={styles.content}>
        {/* Icon */}
        <View style={styles.iconContainer}>
          <Ionicons
            name="heart-outline"
            size={32}
            color="#4CC9C0"
          />
        </View>

        {/* Heading */}
        <Text style={styles.heading}>
          Ready to take the first step?
        </Text>

        {/* Description */}
        <Text style={styles.description}>
          Your mental wellbeing matters. Connect with the support
          you need and start your journey with Mentra.
        </Text>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText} onPress={onSignup}>
            Get Started
          </Text>

          <Ionicons
            name="arrow-forward"
            size={19}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        {/* Small Text */}
        <Text style={styles.bottomText}>
          Take care of your mind. You don't have to do it alone.
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    position: "relative",
    overflow: "hidden",

    paddingHorizontal: 80,
    paddingVertical: 100,

    backgroundColor: "#E8FFFD",
  },

  content: {
    alignItems: "center",
    maxWidth: 800,
    alignSelf: "center",
    zIndex: 2,
  },

  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,

    backgroundColor: "#FFFFFF",

    justifyContent: "center",
    alignItems: "center",

    marginBottom: 25,
  },

  heading: {
    fontSize: 42,
    fontWeight: "700",
    color: "#1F2937",
    textAlign: "center",
  },

  description: {
    marginTop: 18,

    fontSize: 18,
    lineHeight: 29,

    color: "#5F6B78",

    textAlign: "center",

    maxWidth: 650,
  },

  button: {
    marginTop: 32,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "#4CC9C0",

    paddingHorizontal: 32,
    paddingVertical: 17,

    borderRadius: 30,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginRight: 10,
  },

  bottomText: {
    marginTop: 20,

    fontSize: 14,
    color: "#6B7280",

    textAlign: "center",
  },

  decorativeCircle: {
    position: "absolute",

    width: 300,
    height: 300,

    borderRadius: 150,

    backgroundColor: "#D6F8F4",

    top: -120,
    left: -100,

    opacity: 0.7,
  },

});