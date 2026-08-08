import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function SignupScreen({ onLogin, onHome }) {
  const [fullName, setFullName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleSignup = () => {
    if (
      !fullName ||
      !studentEmail ||
      !studentId ||
      !password ||
      !confirmPassword
    ) {
      alert("Please complete all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      alert("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }

    alert("Account created successfully!");
  };

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.pageContent}
      showsVerticalScrollIndicator={false}
    >

      <TouchableOpacity
  style={styles.backHome}
  onPress={onHome}
>
  <Ionicons name="arrow-back" size={22} color="#4CC9C0" />
  <Text style={styles.backHomeText}>Back to Home</Text>
</TouchableOpacity>


      {/* Logo */}
      <Image
        source={require("../../assets/images/mentra-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Heading */}
      <Text style={styles.heading}>Create Your Account</Text>

      <Text style={styles.subtitle}>
        Join Mentra and take the first step toward better mental wellbeing.
      </Text>

      {/* Full Name */}
      <Text style={styles.label}>Full Name</Text>

      <View style={styles.inputContainer}>
        <Ionicons
          name="person-outline"
          size={22}
          color="#94A3B8"
          style={styles.inputIcon}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          placeholderTextColor="#94A3B8"
          value={fullName}
          onChangeText={setFullName}
        />
      </View>

      {/* Student Email */}
      <Text style={styles.label}>Student Email</Text>

      <View style={styles.inputContainer}>
        <Ionicons
          name="mail-outline"
          size={22}
          color="#94A3B8"
          style={styles.inputIcon}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter your student email"
          placeholderTextColor="#94A3B8"
          keyboardType="email-address"
          autoCapitalize="none"
          value={studentEmail}
          onChangeText={setStudentEmail}
        />
      </View>

      {/* Student ID */}
      <Text style={styles.label}>Student ID</Text>

      <View style={styles.inputContainer}>
        <Ionicons
          name="card-outline"
          size={22}
          color="#94A3B8"
          style={styles.inputIcon}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter your student ID"
          placeholderTextColor="#94A3B8"
          value={studentId}
          onChangeText={setStudentId}
        />
      </View>

      {/* Password */}
      <Text style={styles.label}>Password</Text>

      <View style={styles.inputContainer}>
        <Ionicons
          name="lock-closed-outline"
          size={22}
          color="#94A3B8"
          style={styles.inputIcon}
        />

        <TextInput
          style={styles.input}
          placeholder="Create a password"
          placeholderTextColor="#94A3B8"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
        >
          <Ionicons
            name={showPassword ? "eye-outline" : "eye-off-outline"}
            size={22}
            color="#94A3B8"
          />
        </TouchableOpacity>
      </View>

      {/* Confirm Password */}
      <Text style={styles.label}>Confirm Password</Text>

      <View style={styles.inputContainer}>
        <Ionicons
          name="lock-closed-outline"
          size={22}
          color="#94A3B8"
          style={styles.inputIcon}
        />

        <TextInput
          style={styles.input}
          placeholder="Confirm your password"
          placeholderTextColor="#94A3B8"
          secureTextEntry={!showConfirmPassword}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity
          onPress={() =>
            setShowConfirmPassword(!showConfirmPassword)
          }
        >
          <Ionicons
            name={
              showConfirmPassword
                ? "eye-outline"
                : "eye-off-outline"
            }
            size={22}
            color="#94A3B8"
          />
        </TouchableOpacity>
      </View>

      {/* Terms */}
      <TouchableOpacity
        style={styles.termsRow}
        onPress={() => setAcceptedTerms(!acceptedTerms)}
      >
        <View
          style={[
            styles.checkbox,
            acceptedTerms && styles.checkboxChecked,
          ]}
        >
          {acceptedTerms && (
            <Ionicons
              name="checkmark"
              size={15}
              color="#FFFFFF"
            />
          )}
        </View>

        <Text style={styles.termsText}>
          I agree to Mentra's{" "}
          <Text style={styles.link}>Terms of Service</Text>{" "}
          and{" "}
          <Text style={styles.link}>Privacy Policy</Text>
        </Text>
      </TouchableOpacity>

      {/* Create Account Button */}
      <TouchableOpacity
        style={styles.signupButton}
        onPress={handleSignup}
      >
        <Text style={styles.signupButtonText}>
          Create Account
        </Text>

        <Ionicons
          name="arrow-forward"
          size={23}
          color="#FFFFFF"
        />
      </TouchableOpacity>

      {/* Login Link */}
      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>
          Already have an account?{" "}
        </Text>

        <TouchableOpacity onPress={onLogin}>
          <Text style={styles.loginLink}>Log in</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Message */}
      <Text style={styles.bottomText}>
        Your mental wellbeing matters. You are not alone.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#F5FBFB",
  },

  pageContent: {
    alignItems: "center",
    paddingVertical: 45,
    paddingHorizontal: 20,
  },

  logo: {
    width: 125,
    height: 60,
    marginBottom: 20,
  },

  heading: {
    fontSize: 34,
    fontWeight: "700",
    color: "#19345D",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: "#718096",
    textAlign: "center",
    lineHeight: 24,
    maxWidth: 500,
    marginBottom: 30,
  },

  label: {
    width: "100%",
    maxWidth: 440,
    fontSize: 16,
    fontWeight: "600",
    color: "#19345D",
    marginBottom: 8,
    marginTop: 14,
  },

  inputContainer: {
    width: "100%",
    maxWidth: 440,
    height: 54,
    borderWidth: 1,
    borderColor: "#D9E5E7",
    borderRadius: 13,
    backgroundColor: "#FBFEFE",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },

  inputIcon: {
    marginRight: 12,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: "#19345D",
    outlineStyle: "none",
  },

  termsRow: {
    width: "100%",
    maxWidth: 440,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  checkboxChecked: {
    backgroundColor: "#4CC9C0",
    borderColor: "#4CC9C0",
  },

  termsText: {
    flex: 1,
    fontSize: 13,
    color: "#718096",
    lineHeight: 20,
  },

  link: {
    color: "#398EF5",
    fontWeight: "600",
  },

  signupButton: {
    width: "100%",
    maxWidth: 440,
    height: 58,
    backgroundColor: "#4CC9C0",
    borderRadius: 30,
    marginTop: 25,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  signupButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
    marginRight: 12,
  },

  loginContainer: {
    flexDirection: "row",
    marginTop: 25,
    alignItems: "center",
  },

  loginText: {
    color: "#718096",
    fontSize: 15,
  },

  loginLink: {
    color: "#398EF5",
    fontSize: 15,
    fontWeight: "700",
  },

  bottomText: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 20,
    marginBottom: 10,
  },

  backHome: {
  position: "absolute",
  top: 35,
  right: 70,
  flexDirection: "row",
  alignItems: "center",
  zIndex: 10,
},

backHomeText: {
  fontSize: 16,
  fontWeight: "600",
  color: "#4CC9C0",
  marginLeft: 8,
},
});