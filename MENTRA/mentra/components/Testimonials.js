import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const testimonials = [
  {
    id: 1,
    name: "Ama",
    university: "University Student",
    text:
      "Mentra makes it easier to take the first step toward getting support. I really like how simple the platform is.",
  },
  {
    id: 2,
    name: "Daniel",
    university: "University Student",
    text:
      "The idea of being able to find a counsellor and manage appointments in one place makes getting support feel much easier.",
  },
  {
    id: 3,
    name: "Michelle",
    university: "University Student",
    text:
      "I love the student-focused approach. Having everything in one place makes the process feel less overwhelming.",
  },
];

export default function Testimonials() {
  return (
    <View style={styles.container}>

      {/* Section Header */}
      <View style={styles.header}>

        <Text style={styles.heading}>
          What Students Are Saying
        </Text>

        <Text style={styles.subHeading}>
          See how students feel about having accessible mental
          health support in one place.
        </Text>
      </View>

      {/* Testimonials */}
      <View style={styles.cardsContainer}>
        {testimonials.map((testimonial) => (
          <View
            key={testimonial.id}
            style={styles.card}
          >

            {/* Quote Icon */}
            <View style={styles.quoteContainer}>
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={25}
                color="#4CC9C0"
              />
            </View>

            {/* Stars */}
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Ionicons
                  key={star}
                  name="star"
                  size={17}
                  color="#F5B942"
                />
              ))}
            </View>

            {/* Testimonial */}
            <Text style={styles.testimonialText}>
              "{testimonial.text}"
            </Text>

            {/* Student */}
            <View style={styles.studentContainer}>

              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {testimonial.name.charAt(0)}
                </Text>
              </View>

              <View>
                <Text style={styles.name}>
                  {testimonial.name}
                </Text>

                <Text style={styles.university}>
                  {testimonial.university}
                </Text>
              </View>

            </View>

          </View>
        ))}
      </View>

      {/* Trust Statement */}
      <View style={styles.trustContainer}>
        <Ionicons
          name="heart-outline"
          size={22}
          color="#4CC9C0"
        />

        <Text style={styles.trustText}>
          Your wellbeing matters. We're here to support your journey.
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    paddingHorizontal: 80,
    paddingVertical: 100,
    backgroundColor: "#FFFFFF",
  },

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

  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 60,
  },

  card: {
    width: "31.5%",
    backgroundColor: "#F8FAFC",
    borderRadius: 20,
    padding: 30,

    borderWidth: 1,
    borderColor: "#E5E7EB",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.05,
    shadowRadius: 15,

    elevation: 3,
  },

  quoteContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#E8FFFD",

    justifyContent: "center",
    alignItems: "center",

    marginBottom: 18,
  },

  stars: {
    flexDirection: "row",
    marginBottom: 20,
  },

  testimonialText: {
    fontSize: 16,
    lineHeight: 27,
    color: "#4B5563",
    minHeight: 110,
  },

  studentContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 25,
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#DFF8F5",

    justifyContent: "center",
    alignItems: "center",

    marginRight: 12,
  },

  avatarText: {
    fontSize: 17,
    fontWeight: "700",
    color: "#4CC9C0",
  },

  name: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1F2937",
  },

  university: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 3,
  },

  trustContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    marginTop: 55,
  },

  trustText: {
    marginLeft: 10,
    fontSize: 16,
    color: "#6B7280",
  },

});