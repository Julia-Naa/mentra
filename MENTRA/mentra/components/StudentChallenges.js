import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const challenges = [
  {
    id: 1,
    icon: "book-outline",
    title: "Academic Stress",
    description:
      "Manage coursework, deadlines, assignments, and exam pressure with the right support.",
  },
  {
    id: 2,
    icon: "alert-circle-outline",
    title: "Anxiety & Panic",
    description:
      "Learn healthy coping strategies for anxiety, overwhelming thoughts, and stressful situations.",
  },
  {
    id: 3,
    icon: "moon-outline",
    title: "Sleep Problems",
    description:
      "Develop healthier sleep habits and improve your overall wellbeing during busy semesters.",
  },
  {
    id: 4,
    icon: "heart-dislike-outline",
    title: "Relationship Challenges",
    description:
      "Get support when dealing with friendships, family concerns, breakups, or romantic relationships.",
  },
  {
    id: 5,
    icon: "school-outline",
    title: "Career Uncertainty",
    description:
      "Navigate uncertainty about your career, internships, academic choices, and future.",
  },
  {
    id: 6,
    icon: "happy-outline",
    title: "Self-Esteem & Confidence",
    description:
      "Build confidence, resilience, self-awareness, and a healthier relationship with yourself.",
  },
];

export default function StudentChallenges() {
  return (
    <View style={styles.container}>

      {/* Section Header */}
      <View style={styles.header}>
        
        <Text style={styles.heading}>
          You're Not Alone
        </Text>

        <Text style={styles.subHeading}>
          University life comes with unique pressures. Whatever you're
          facing, Mentra is here to help you find the right support.
        </Text>
      </View>

      {/* Challenge Cards */}
      <View style={styles.cardsContainer}>
        {challenges.map((challenge) => (
          <TouchableOpacity
            key={challenge.id}
            style={styles.card}
            activeOpacity={0.8}
          >
            {/* Icon */}
            <View style={styles.iconContainer}>
              <Ionicons
                name={challenge.icon}
                size={32}
                color="#4CC9C0"
              />
            </View>

            {/* Title */}
            <Text style={styles.cardTitle}>
              {challenge.title}
            </Text>

            {/* Description */}
            <Text style={styles.cardDescription}>
              {challenge.description}
            </Text>

            {/* Learn More */}
            <View style={styles.learnMoreContainer}>
              <Text style={styles.learnMore}>
                Learn more
              </Text>

              <Ionicons
                name="arrow-forward"
                size={16}
                color="#4CC9C0"
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Bottom CTA */}
      <View style={styles.bottomSection}>
        <Text style={styles.bottomText}>
          No matter what you're facing, you don't have to face it alone.
        </Text>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            Start Your Mental Wellness Journey
          </Text>

          <Ionicons
            name="arrow-forward"
            size={18}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  /* Main Section */
  container: {
    paddingHorizontal: 80,
    paddingVertical: 100,
    backgroundColor: "#F8FAFC",
  },

  /* Header */
  header: {
    alignItems: "center",
    maxWidth: 800,
    alignSelf: "center",
  },



  heading: {
    fontSize: 42,
    fontWeight: "700",
    color: "#1F2937",
    textAlign: "center",
  },

  subHeading: {
    marginTop: 16,
    fontSize: 18,
    lineHeight: 29,
    color: "#6B7280",
    textAlign: "center",
  },

  /* Cards */
  cardsContainer: {
    marginTop: 60,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "31.5%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 30,
    marginBottom: 25,

    borderWidth: 1,
    borderColor: "#E5E7EB",

    // Web browsers will use these shadow properties
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.06,
    shadowRadius: 15,

    elevation: 3,
  },

  /* Icon */
  iconContainer: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#E8FFFD",

    justifyContent: "center",
    alignItems: "center",

    marginBottom: 22,
  },

  /* Card Text */
  cardTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 12,
  },

  cardDescription: {
    fontSize: 15.5,
    lineHeight: 26,
    color: "#6B7280",
  },

  /* Learn More */
  learnMoreContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 22,
  },

  learnMore: {
    fontSize: 15,
    fontWeight: "600",
    color: "#4CC9C0",
    marginRight: 7,
  },

  /* Bottom CTA */
  bottomSection: {
    alignItems: "center",
    marginTop: 55,
  },

  bottomText: {
    fontSize: 19,
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
    marginBottom: 22,
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "#4CC9C0",

    paddingHorizontal: 28,
    paddingVertical: 16,

    borderRadius: 30,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    marginRight: 10,
  },

});