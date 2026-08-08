import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const questions = [
  {
    id: 1,
    question: "What is Mentra?",
    answer:
      "Mentra is a mental health support platform designed to help university students connect with counsellors and therapists, book sessions, communicate securely, and access mental health support.",
  },
  {
    id: 2,
    question: "Who can use Mentra?",
    answer:
      "Mentra is designed primarily for university students who want convenient access to professional mental health and counselling support.",
  },
  {
    id: 3,
    question: "How do I find a counsellor?",
    answer:
      "After creating an account, you can browse available counsellors and therapists based on their areas of expertise, availability, and other relevant information.",
  },
  {
    id: 4,
    question: "Can I book an appointment online?",
    answer:
      "Yes. Students will be able to view available appointment times and request or book sessions directly through the platform.",
  },
  {
    id: 5,
    question: "Can I communicate with my counsellor online?",
    answer:
      "Yes. Mentra is designed to provide secure communication between students and their assigned counsellors or therapists.",
  },
  {
    id: 6,
    question: "Is my information kept private?",
    answer:
      "Mentra is designed with privacy and security in mind. Personal information and conversations should only be accessible to authorised users and handled according to applicable privacy requirements.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  const toggleQuestion = (id) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
      

        <Text style={styles.heading}>
          Have Questions? We've Got Answers
        </Text>

        <Text style={styles.subHeading}>
          Everything you need to know about Mentra and
          getting mental health support.
        </Text>
      </View>

      {/* Questions */}
      <View style={styles.questionsContainer}>
        {questions.map((item) => {
          const isOpen = openId === item.id;

          return (
            <View
              key={item.id}
              style={[
                styles.questionCard,
                isOpen && styles.openCard,
              ]}
            >
              <TouchableOpacity
                style={styles.questionButton}
                onPress={() => toggleQuestion(item.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.question}>
                  {item.question}
                </Text>

                <View style={styles.iconContainer}>
                  <Ionicons
                    name={
                      isOpen
                        ? "remove-outline"
                        : "add-outline"
                    }
                    size={22}
                    color="#4CC9C0"
                  />
                </View>
              </TouchableOpacity>

              {isOpen && (
                <View style={styles.answerContainer}>
                  <Text style={styles.answer}>
                    {item.answer}
                  </Text>
                </View>
              )}
            </View>
          );
        })}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    paddingHorizontal: 80,
    paddingVertical: 100,
    backgroundColor: "#F8FAFC",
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

  questionsContainer: {
    width: "75%",
    maxWidth: 900,
    alignSelf: "center",
    marginTop: 55,
  },

  questionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    overflow: "hidden",
  },

  openCard: {
    borderColor: "#C8F3EF",
  },

  questionButton: {
    minHeight: 70,
    paddingHorizontal: 25,
    paddingVertical: 18,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  question: {
    flex: 1,
    fontSize: 17,
    fontWeight: "600",
    color: "#1F2937",
    marginRight: 20,
  },

  iconContainer: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#E8FFFD",

    alignItems: "center",
    justifyContent: "center",
  },

  answerContainer: {
    paddingHorizontal: 25,
    paddingBottom: 25,
  },

  answer: {
    fontSize: 15.5,
    lineHeight: 26,
    color: "#6B7280",
  },

});