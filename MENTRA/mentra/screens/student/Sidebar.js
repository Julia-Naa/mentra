import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const NAV_ITEMS = [
  { key: "dashboard", icon: "home-outline", label: "Dashboard" },
  { key: "therapists", icon: "people-outline", label: "Therapists" },
  { key: "appointments", icon: "calendar-outline", label: "Appointments" },
  { key: "messages", icon: "chatbubble-outline", label: "Messages", badge: 3 },
  { key: "resources", icon: "book-outline", label: "Resources" },
  { key: "mood-tracker", icon: "happy-outline", label: "Mood Tracker" },
  { key: "profile", icon: "person-outline", label: "Profile" },
  { key: "settings", icon: "settings-outline", label: "Settings" },
  { key: "help", icon: "help-circle-outline", label: "Help & Support" },
];

export default function Sidebar({ active, onNavigate, onLogout }) {
  return (
    <View style={styles.sidebar}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.sidebarContent}
      >
        <Image
          source={require("../assets/images/mentra-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.menu}>
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                style={[styles.menuItem, isActive && styles.activeMenu]}
                onPress={() => onNavigate(item.key)}
              >
                <Ionicons
                  name={item.icon}
                  size={23}
                  color={isActive ? "#4CC9C0" : "#7183A7"}
                />
                <Text style={isActive ? styles.activeMenuText : styles.menuText}>
                  {item.label}
                </Text>

                {item.badge ? (
                  <View style={styles.notificationBadge}>
                    <Text style={styles.badgeText}>{item.badge}</Text>
                  </View>
                ) : null}
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity style={styles.menuItem} onPress={onLogout}>
            <Ionicons name="log-out-outline" size={23} color="#7183A7" />
            <Text style={styles.menuText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.helpCard}>
          <Ionicons name="heart-circle-outline" size={70} color="#4CC9C0" />
          <Text style={styles.helpTitle}>You are not alone.</Text>
          <Text style={styles.helpText}>
            We are here to support you every step of the way.
          </Text>
          <TouchableOpacity style={styles.helpButton}>
            <Text style={styles.helpButtonText}>Need Help Now?</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 275,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 18,
    paddingTop: 25,
    borderRightWidth: 1,
    borderRightColor: "#EDF2F4",
  },
  logo: {
    width: 160,
    height: 65,
    alignSelf: "center",
    marginBottom: 25,
  },
  menu: {
    width: "100%",
  },
  menuItem: {
    height: 51,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 7,
  },
  activeMenu: {
    backgroundColor: "#EAF9F7",
  },
  menuText: {
    color: "#536584",
    fontSize: 15,
    marginLeft: 17,
    fontWeight: "500",
  },
  activeMenuText: {
    color: "#162D55",
    fontSize: 15,
    marginLeft: 17,
    fontWeight: "700",
  },
  notificationBadge: {
    marginLeft: "auto",
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#8174EA",
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  helpCard: {
    marginTop: 25,
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E7EEF0",
    alignItems: "center",
  },
  helpTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#162D55",
    marginTop: 10,
  },
  helpText: {
    textAlign: "center",
    color: "#7183A7",
    lineHeight: 21,
    marginTop: 8,
    fontSize: 13,
  },
  helpButton: {
    backgroundColor: "#4CC9C0",
    borderRadius: 25,
    paddingVertical: 11,
    paddingHorizontal: 20,
    marginTop: 15,
  },
  helpButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
});