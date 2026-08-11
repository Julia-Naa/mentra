import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen({ onSignup, onHome, onForgotPassword, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = () => {
    console.log("Login pressed");
    console.log("Email:", email);
    console.log("Password:", password);
    onLogin(); // Call the onLogin function passed as a prop to navigate to the dashboard
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top navigation */}
      <View style={styles.topBar}>
        <TouchableOpacity>
          <Image
            source={require("../../assets/images/mentra-logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeButton} onPress={onHome}>
          <Ionicons
            name="arrow-back-outline"
            size={18}
            color="#4CC9C0"
          />

          <Text style={styles.homeText}>Back to Home</Text>
        </TouchableOpacity>
      </View>

      {/* Main content */}
      <View style={styles.mainContent}>
        <View style={styles.loginCard}>

          {/* Logo */}
          <Image
            source={require("../../assets/images/mentra-logo.png")}
            style={styles.loginLogo}
            resizeMode="contain"
          />

          <Text style={styles.title}>Welcome Back</Text>

          <Text style={styles.subtitle}>
            Sign in to continue your wellness journey.
          </Text>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>

            <View style={styles.inputWrapper}>
              <Ionicons
                name="mail-outline"
                size={20}
                color="#9CA3AF"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#9CA3AF"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>

            <View style={styles.inputWrapper}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#9CA3AF"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#9CA3AF"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />

              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons
                  name={
                    showPassword
                      ? "eye-off-outline"
                      : "eye-outline"
                  }
                  size={20}
                  color="#9CA3AF"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Remember + Forgot */}
          <View style={styles.optionsRow}>

            <TouchableOpacity
              style={styles.rememberContainer}
              onPress={() => setRememberMe(!rememberMe)}
            >
              <View
                style={[
                  styles.checkbox,
                  rememberMe && styles.checkboxChecked,
                ]}
              >
                {rememberMe && (
                  <Ionicons
                    name="checkmark"
                    size={14}
                    color="#FFFFFF"
                  />
                )}
              </View>

              <Text style={styles.rememberText}>
                Remember me
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onForgotPassword}>
              <Text style={styles.forgotText}>
                Forgot password?
              </Text>
            </TouchableOpacity>

          </View>

          {/* Login button */}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
          >
            <Text style={styles.loginButtonText}>
              Log In
            </Text>

            <Ionicons
              name="arrow-forward"
              size={20}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />

            <Text style={styles.orText}>or</Text>

            <View style={styles.divider} />
          </View>

          {/* Sign up */}
          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>
              Don't have an account?
            </Text>

            <TouchableOpacity onPress={onSignup}>
              <Text style={styles.signupLink}>
                Create an account
              </Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>

      {/* Footer message */}
      <Text style={styles.bottomText}>
        Your mental wellbeing matters. You are not alone.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FCFC",
  },

  topBar: {
    height: 85,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 70,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF2F2",
  },

  logo: {
    width: 125,
    height: 55,
  },

  homeButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  homeText: {
    fontSize: 15,
    color: "#4CC9C0",
    fontWeight: "600",
  },

  mainContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },

  loginCard: {
    width: 470,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingHorizontal: 45,
    paddingVertical: 40,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.08,
    shadowRadius: 20,

    elevation: 5,
  },

  loginLogo: {
    width: 145,
    height: 60,
    alignSelf: "center",
    marginBottom: 15,
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#172B4D",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 30,
  },

  inputGroup: {
    marginBottom: 20,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#172B4D",
    marginBottom: 8,
  },

  inputWrapper: {
    height: 52,
    borderWidth: 1,
    borderColor: "#DDE7E7",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: "#FAFEFE",
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: "#172B4D",
    marginLeft: 10,
    outlineStyle: "none",
  },

  optionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  rememberContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },

  checkboxChecked: {
    backgroundColor: "#4CC9C0",
    borderColor: "#4CC9C0",
  },

  rememberText: {
    fontSize: 13,
    color: "#6B7280",
  },

  forgotText: {
    fontSize: 13,
    color: "#4A90E2",
    fontWeight: "600",
  },

  loginButton: {
    height: 54,
    backgroundColor: "#4CC9C0",
    borderRadius: 27,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 28,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E7EB",
  },

  orText: {
    marginHorizontal: 15,
    color: "#9CA3AF",
    fontSize: 13,
  },

  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },

  signupText: {
    color: "#6B7280",
    fontSize: 14,
  },

  signupLink: {
    color: "#4A90E2",
    fontSize: 14,
    fontWeight: "700",
  },

  bottomText: {
    textAlign: "center",
    color: "#9CA3AF",
    fontSize: 13,
    marginBottom: 25,
  },
});