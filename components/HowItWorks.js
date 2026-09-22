import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const steps = [
  {
    id: 1,
    icon: "person-add-outline",
    title: "Create Account",
    description: "Sign up as a student using your university email.",
  },
  {
    id: 2,
    icon: "search-outline",
    title: "Choose Counsellor",
    description: "Browse verified counsellors and mental health professionals.",
  },
  {
    id: 3,
    icon: "calendar-outline",
    title: "Book Session",
    description: "Choose a date and time that fits your schedule.",
  },
  {
    id: 4,
    icon: "chatbubble-ellipses-outline",
    title: "Start Your Journey",
    description: "Begin secure online counselling sessions and improve your wellbeing.",
  },
];

export default function HowItWorks() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>How It Works</Text>

      <Text style={styles.subHeading}>
        Getting support is simple. Follow these four easy steps to connect with
        a licensed mental health professional.
      </Text>

      <View style={styles.stepsContainer}>
        {steps.map((step) => (
          <View key={step.id} style={styles.stepCard}>
            <View style={styles.iconCircle}>
              <Ionicons
                name={step.icon}
                size={34}
                color="#4CC9C0"
              />
            </View>

            <View style={styles.numberCircle}>
              <Text style={styles.number}>{step.id}</Text>
            </View>

            <Text style={styles.title}>{step.title}</Text>

            <Text style={styles.description}>
              {step.description}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    paddingVertical: 100,
    paddingHorizontal: 80,
    backgroundColor: "#FFFFFF",
  },

  heading: {
    fontSize: 42,
    fontWeight: "700",
    textAlign: "center",
    color: "#1F2937",
  },

  subHeading: {
    marginTop: 15,
    textAlign: "center",
    fontSize: 18,
    color: "#6B7280",
    width: "65%",
    alignSelf: "center",
    lineHeight: 28,
  },

  stepsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 70,
  },

  stepCard: {
    width: "22%",
    alignItems: "center",
  },

  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#ECFDF5",
    justifyContent: "center",
    alignItems: "center",
  },

  numberCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#4CC9C0",
    justifyContent: "center",
    alignItems: "center",
    marginTop: -10,
  },

  number: {
    color: "#fff",
    fontWeight: "700",
  },

  title: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: "700",
    color: "#1F2937",
    textAlign: "center",
  },

  description: {
    marginTop: 12,
    textAlign: "center",
    color: "#6B7280",
    fontSize: 16,
    lineHeight: 26,
  },
});