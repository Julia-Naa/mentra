import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function WhyMentra() {
  const features = [
    {
      icon: "people-outline",
      title: "Licensed Professionals",
      description:
        "Connect with qualified counsellors and therapists who understand student challenges.",
    },
    {
      icon: "shield-checkmark-outline",
      title: "Safe & Confidential",
      description:
        "Your conversations and personal information are protected with secure technology.",
    },
    {
      icon: "calendar-outline",
      title: "Easy Appointment Booking",
      description:
        "Schedule counselling sessions at times that fit your academic timetable.",
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Why Choose Mentra?</Text>

      <Text style={styles.subHeading}>
        Supporting students with accessible, secure and professional mental
        health care.
      </Text>

      <View style={styles.cardsContainer}>
        {features.map((feature, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.iconContainer}>
              <Ionicons
                name={feature.icon}
                size={34}
                color="#4CC9C0"
              />
            </View>

            <Text style={styles.cardTitle}>
              {feature.title}
            </Text>

            <Text style={styles.cardDescription}>
              {feature.description}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 80,
    paddingVertical: 90,
    backgroundColor: "#FFFFFF",
  },

  heading: {
    fontSize: 42,
    fontWeight: "700",
    textAlign: "center",
    color: "#1F2937",
  },

  subHeading: {
    textAlign: "center",
    color: "#6B7280",
    fontSize: 18,
    marginTop: 15,
    width: "60%",
    alignSelf: "center",
    lineHeight: 28,
  },

  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 60,
  },

  card: {
    width: "31%",
    backgroundColor: "#F8FAFC",
    padding: 30,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#E8FFFD",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 15,
  },

  cardDescription: {
    fontSize: 16,
    color: "#6B7280",
    lineHeight: 28,
  },
});