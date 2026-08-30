import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiPost } from "../../api/client";

export default function ForgotPasswordScreen({ onLogin, onHome }) {
  const [step, setStep] = useState("email"); // "email" | "question" | "done"
  const [email, setEmail] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleLookup = async () => {
    if (email.trim() === "") return;
    setError("");
    setSubmitting(true);
    try {
      const { question } = await apiPost("/auth/forgot-password/lookup", { email });
      setQuestion(question);
      setStep("question");
    } catch (e) {
      setError(e.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = async () => {
    if (!answer || !newPassword || !confirmPassword) {
      setError("Please fill in every field.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await apiPost("/auth/forgot-password/reset", { email, answer, newPassword });
      setStep("done");
    } catch (e) {
      setError(e.message || "Incorrect answer");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.page}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onHome}>
          <Image
            source={require("../../assets/images/mentra-logo.png")}
            style={styles.headerLogo}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.backHome} onPress={onHome}>
          <Ionicons name="arrow-back" size={21} color="#4CC9C0" />
          <Text style={styles.backHomeText}>Back to Home</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <View style={styles.card}>
          <Image
            source={require("../../assets/images/mentra-logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />

          {step === "email" && (
            <>
              <Text style={styles.title}>Forgot Your Password?</Text>
              <Text style={styles.subtitle}>
                Enter your email address and we'll ask you your security question.
              </Text>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="mail-outline" size={21} color="#94A3B8" />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your email"
                    placeholderTextColor="#A0AEC0"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              {!!error && <Text style={styles.errorText}>{error}</Text>}

              <TouchableOpacity
                style={[styles.resetButton, submitting && styles.buttonDisabled]}
                onPress={handleLookup}
                disabled={submitting}
              >
                {submitting ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <>
                    <Text style={styles.resetButtonText}>Continue</Text>
                    <Ionicons name="arrow-forward" size={22} color="#FFFFFF" />
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity style={styles.loginButton} onPress={onLogin}>
                <Ionicons name="arrow-back" size={18} color="#4CC9C0" />
                <Text style={styles.loginText}>Back to Login</Text>
              </TouchableOpacity>
            </>
          )}

          {step === "question" && (
            <>
              <Text style={styles.title}>Security Question</Text>
              <Text style={styles.subtitle}>{question}</Text>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Your Answer</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="help-circle-outline" size={21} color="#94A3B8" />
                  <TextInput
                    style={styles.input}
                    placeholder="Answer"
                    placeholderTextColor="#A0AEC0"
                    value={answer}
                    onChangeText={setAnswer}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>New Password</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="lock-closed-outline" size={21} color="#94A3B8" />
                  <TextInput
                    style={styles.input}
                    placeholder="New password"
                    placeholderTextColor="#A0AEC0"
                    secureTextEntry
                    value={newPassword}
                    onChangeText={setNewPassword}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Confirm New Password</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="lock-closed-outline" size={21} color="#94A3B8" />
                  <TextInput
                    style={styles.input}
                    placeholder="Confirm new password"
                    placeholderTextColor="#A0AEC0"
                    secureTextEntry
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                  />
                </View>
              </View>

              {!!error && <Text style={styles.errorText}>{error}</Text>}

              <TouchableOpacity
                style={[styles.resetButton, submitting && styles.buttonDisabled]}
                onPress={handleReset}
                disabled={submitting}
              >
                {submitting ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <>
                    <Text style={styles.resetButtonText}>Reset Password</Text>
                    <Ionicons name="arrow-forward" size={22} color="#FFFFFF" />
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity style={styles.loginButton} onPress={onLogin}>
                <Ionicons name="arrow-back" size={18} color="#4CC9C0" />
                <Text style={styles.loginText}>Back to Login</Text>
              </TouchableOpacity>
            </>
          )}

          {step === "done" && (
            <>
              <View style={styles.successIcon}>
                <Ionicons name="checkmark" size={38} color="#FFFFFF" />
              </View>

              <Text style={styles.title}>Password Reset</Text>
              <Text style={styles.helpText}>
                Your password has been changed. You can now log in with your new password.
              </Text>

              <TouchableOpacity style={styles.resetButton} onPress={onLogin}>
                <Text style={styles.resetButtonText}>Back to Login</Text>
                <Ionicons name="arrow-forward" size={22} color="#FFFFFF" />
              </TouchableOpacity>
            </>
          )}

          <Text style={styles.footerText}>Your mental wellbeing matters. You are not alone.</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#F7FCFC",
    minHeight: "100vh",
  },

  header: {
    height: 90,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 90,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F4F5",
  },

  headerLogo: { width: 110, height: 55 },
  backHome: { flexDirection: "row", alignItems: "center" },
  backHomeText: { color: "#4CC9C0", fontSize: 16, fontWeight: "600", marginLeft: 8 },

  content: { flex: 1, justifyContent: "center", alignItems: "center", paddingVertical: 50 },

  card: {
    width: 510,
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    paddingHorizontal: 50,
    paddingVertical: 45,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 5,
  },

  logo: { width: 130, height: 60, marginBottom: 25 },

  title: { fontSize: 32, fontWeight: "700", color: "#18345D", textAlign: "center", marginBottom: 12 },
  subtitle: { fontSize: 16, color: "#718096", textAlign: "center", lineHeight: 24, marginBottom: 32, maxWidth: 390 },

  inputGroup: { width: "100%", marginBottom: 20 },
  label: { fontSize: 16, fontWeight: "600", color: "#18345D", marginBottom: 9 },
  inputContainer: {
    width: "100%",
    height: 56,
    borderWidth: 1,
    borderColor: "#D9E5E7",
    borderRadius: 14,
    backgroundColor: "#FBFEFE",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 17,
  },
  input: { flex: 1, fontSize: 16, color: "#18345D", marginLeft: 12, outlineStyle: "none" },

  errorText: { width: "100%", color: "#DC2626", fontSize: 13, marginBottom: 10, textAlign: "center" },

  resetButton: {
    width: "100%",
    height: 58,
    borderRadius: 30,
    backgroundColor: "#4CC9C0",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
  },
  resetButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700", marginRight: 10 },
  buttonDisabled: { opacity: 0.7 },

  loginButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", marginTop: 25 },
  loginText: { color: "#4CC9C0", fontSize: 15, fontWeight: "600", marginLeft: 7 },

  successIcon: {
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: "#4CC9C0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  helpText: { fontSize: 15, color: "#718096", textAlign: "center", lineHeight: 23, marginBottom: 20 },
  footerText: { fontSize: 13, color: "#94A3B8", textAlign: "center", marginTop: 30 },
});
