import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ForgotPasswordScreen({ onLogin, onHome, }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSendReset = () => {
    if (email.trim() === "") {
      return;
    }

    setSubmitted(true);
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

        <TouchableOpacity
          style={styles.backHome}
          onPress={onHome}
        >
          <Ionicons
            name="arrow-back"
            size={21}
            color="#4CC9C0"
          />

          <Text style={styles.backHomeText}>
            Back to Home
          </Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.content}>

        <View style={styles.card}>

          {/* Logo */}
          <Image
            source={require("../../assets/images/mentra-logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />

          {!submitted ? (
            <>
              {/* Heading */}
              <Text style={styles.title}>
                Forgot Your Password?
              </Text>

              <Text style={styles.subtitle}>
                Don't worry. Enter your email address and we'll
                help you reset your password.
              </Text>

              {/* Email */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  Email Address
                </Text>

                <View style={styles.inputContainer}>
                  <Ionicons
                    name="mail-outline"
                    size={21}
                    color="#94A3B8"
                  />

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

              {/* Reset Button */}
              <TouchableOpacity
                style={styles.resetButton}
                onPress={handleSendReset}
              >
                <Text style={styles.resetButtonText}>
                  Send Reset Link
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={22}
                  color="#FFFFFF"
                />
              </TouchableOpacity>

              {/* Back to Login */}
              <TouchableOpacity
                style={styles.loginButton}
                onPress={onLogin}
              >
                <Ionicons
                  name="arrow-back"
                  size={18}
                  color="#4CC9C0"
                />

                <Text style={styles.loginText}>
                  Back to Login
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              {/* Success Icon */}
              <View style={styles.successIcon}>
                <Ionicons
                  name="checkmark"
                  size={38}
                  color="#FFFFFF"
                />
              </View>

              <Text style={styles.title}>
                Check Your Email
              </Text>

              <Text style={styles.subtitle}>
                We've sent a password reset link to:
              </Text>

              <Text style={styles.emailText}>
                {email}
              </Text>

              <Text style={styles.helpText}>
                Please check your inbox and follow the
                instructions to reset your password.
              </Text>

              {/* Back to Login */}
              <TouchableOpacity
                style={styles.resetButton}
                onPress={onLogin}
              >
                <Text style={styles.resetButtonText}>
                  Back to Login
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={22}
                  color="#FFFFFF"
                />
              </TouchableOpacity>

              {/* Try Another Email */}
              <TouchableOpacity
                style={styles.loginButton}
                onPress={() => setSubmitted(false)}
              >
                <Text style={styles.loginText}>
                  Use a different email
                </Text>
              </TouchableOpacity>
            </>
          )}

          {/* Footer */}
          <Text style={styles.footerText}>
            Your mental wellbeing matters. You are not alone.
          </Text>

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

  /* Header */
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

  headerLogo: {
    width: 110,
    height: 55,
  },

  backHome: {
    flexDirection: "row",
    alignItems: "center",
  },

  backHomeText: {
    color: "#4CC9C0",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },

  /* Main */
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 50,
  },

  card: {
    width: 510,
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    paddingHorizontal: 50,
    paddingVertical: 45,
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.08,
    shadowRadius: 20,

    elevation: 5,
  },

  logo: {
    width: 130,
    height: 60,
    marginBottom: 25,
  },

  /* Text */
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#18345D",
    textAlign: "center",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    color: "#718096",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 32,
    maxWidth: 390,
  },

  /* Input */
  inputGroup: {
    width: "100%",
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#18345D",
    marginBottom: 9,
  },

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

  input: {
    flex: 1,
    fontSize: 16,
    color: "#18345D",
    marginLeft: 12,
    outlineStyle: "none",
  },

  /* Reset button */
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

  resetButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginRight: 10,
  },

  /* Login button */
  loginButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 25,
  },

  loginText: {
    color: "#4CC9C0",
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 7,
  },

  /* Success */
  successIcon: {
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: "#4CC9C0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  emailText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#18345D",
    marginBottom: 15,
  },

  helpText: {
    fontSize: 15,
    color: "#718096",
    textAlign: "center",
    lineHeight: 23,
    marginBottom: 20,
  },

  footerText: {
    fontSize: 13,
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 30,
  },
});