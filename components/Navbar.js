import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";

export default function Navbar({ onLogin, onSignup, onHome }) {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        
        
        <Image
  source={require("../assets/images/mentra-logo.png")}
  style={styles.logo}
  resizeMode="contain"
/>
        
      </View>

      {/* Navigation Links */}
      <View style={styles.menu}>
        <TouchableOpacity onPress={onHome}>
          <Text style={styles.active}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.link}>About</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.link}>Resources</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.link}>Therapists</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.link}>Contact</Text>
        </TouchableOpacity>
      </View>

      {/* Right Buttons */}
      <View style={styles.rightSection}>
        <TouchableOpacity onPress={onLogin}>
          <Text style={styles.login}>Log In</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onSignup} style={styles.button}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 85,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 80,

    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F2",
  },

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  logo: {
    width: 130,
    height: 130,
    
  },

  

  menu: {
    flexDirection: "row",
    alignItems: "center",
  },

  link: {
    marginHorizontal: 18,
    color: "#444",
    fontSize: 16,
  },

  active: {
    marginHorizontal: 18,
    color: "#4CC9C0",
    fontSize: 16,
    fontWeight: "600",
  },

  rightSection: {
    flexDirection: "row",
    alignItems: "center",
  },

  login: {
    marginRight: 30,
    fontSize: 16,
    color: "#222",
  },

  button: {
    backgroundColor: "#4CC9C0",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 30,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});