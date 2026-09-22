import React, { useState, useEffect } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import InfoModal, { Paragraph } from "./InfoModal";
import { apiPost } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function ContactSupportModal({ visible, onClose }) {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (visible) {
      setName(user?.name || "");
      setEmail(user?.email || "");
      setMessage("");
      setError("");
      setSent(false);
    }
  }, [visible, user]);

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in every field.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await apiPost("/support", { name, email, message });
      setSent(true);
    } catch (e) {
      setError(e.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <InfoModal visible={visible} onClose={onClose} title="Contact Support">
      {sent ? (
        <Paragraph>
          Thanks, {name.split(" ")[0]} — your message has been sent to the Mentra support team. We'll get back to you at{" "}
          {email}.
        </Paragraph>
      ) : (
        <View>
          <Paragraph>Have a question or an issue? Send us a message and the support team will follow up by email.</Paragraph>

          {!!error && <Text style={styles.error}>{error}</Text>}

          <Text style={styles.label}>Your name</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Your name" />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Message</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            value={message}
            onChangeText={setMessage}
            placeholder="How can we help?"
            multiline
            numberOfLines={4}
          />

          <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={submitting}>
            {submitting ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>Send Message</Text>}
          </TouchableOpacity>
        </View>
      )}
    </InfoModal>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 13, fontWeight: "600", color: "#172B4D", marginTop: 14, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#DDE7E7",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: "#172B4D",
    backgroundColor: "#FAFEFE",
  },
  textarea: { height: 100, textAlignVertical: "top" },
  error: { color: "#DC2626", fontSize: 13, marginTop: 8 },
  button: {
    marginTop: 20,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#4CC9C0",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { color: "#FFFFFF", fontSize: 15, fontWeight: "700" },
});
