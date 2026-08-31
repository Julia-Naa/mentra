import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPatch } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useUnreadCount } from "../../hooks/useUnreadCount";
import { TermsModal, PrivacyModal, FAQModal } from "../../components/LegalModals";
import ContactSupportModal from "../../components/ContactSupportModal";
import ChangePasswordModal from "../../components/ChangePasswordModal";

export default function Settings({
  onDashboard,
  onTherapists,
  onAppointments,
  onMessages,
  onResources,
  onMoodTracker,
  onProfile,
  onLogout,
  onNotifications,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;
  const { user } = useAuth();
  const unreadCount = useUnreadCount();

  const [activeModal, setActiveModal] = useState(null); // "terms" | "privacy" | "faq" | "contact" | "password" | null

  const [appointmentNotifications, setAppointmentNotifications] =
    useState(true);

  const [messageNotifications, setMessageNotifications] =
    useState(true);

  const [moodReminders, setMoodReminders] =
    useState(false);

  const [resourceNotifications, setResourceNotifications] =
    useState(true);

  const [twoFactor, setTwoFactor] =
    useState(false);

  const [darkMode, setDarkMode] =
    useState(false);

  useEffect(() => {
    apiGet("/profile").then(({ user }) => {
      setAppointmentNotifications(user.notifyAppointments);
      setMessageNotifications(user.notifyMessages);
      setDarkMode(user.darkMode);
    });
  }, []);

  const toggleAppointmentNotifications = (value) => {
    setAppointmentNotifications(value);
    apiPatch("/profile/notification-settings", { notifyAppointments: value });
  };

  const toggleMessageNotifications = (value) => {
    setMessageNotifications(value);
    apiPatch("/profile/notification-settings", { notifyMessages: value });
  };

  const toggleDarkMode = (value) => {
    setDarkMode(value);
    apiPatch("/profile/notification-settings", { darkMode: value });
  };

  return (
    <View style={styles.container}>

      {/* SIDEBAR */}
      {!isMobile && (
        <View style={styles.sidebar}>

        <Image
          source={require("../../assets/images/mentra-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.sidebarContent}
          >
            <SidebarItem
              icon="home-outline"
              title="Dashboard"
              onPress={onDashboard}
            />

            <SidebarItem
              icon="people-outline"
              title="Counsellors"
              onPress={onTherapists}
            />

            <SidebarItem
              icon="calendar-outline"
              title="Appointments"
              onPress={onAppointments}
            />

            <SidebarItem
              icon="chatbubble-outline"
              title="Messages"
              onPress={onMessages}
            />

            <SidebarItem
              icon="book-outline"
              title="Resources"
              onPress={onResources}
            />

            <SidebarItem
              icon="happy-outline"
              title="Mood Tracker"
              onPress={onMoodTracker}
            />

            <SidebarItem
              icon="person-outline"
              title="Profile"
              onPress={onProfile}
            />

            <SidebarItem
              icon="settings-outline"
              title="Settings"
              active
            />

            <SidebarItem
              icon="help-circle-outline"
              title="Help & Support"
            />

            <View style={styles.sidebarSpacer} />

            <SidebarItem
              icon="log-out-outline"
              title="Log Out"
              danger
              onPress={onLogout}
            />
          </ScrollView>
        </View>
      )}

      {/* MAIN CONTENT */}
      <View
        style={[
          styles.mainContent,
          isMobile && styles.mobileMainContent,
        ]}
      >

        {/* MOBILE HEADER */}
        {isMobile && (
          <View style={styles.mobileHeader}>

            <TouchableOpacity>
              <Ionicons
                name="menu-outline"
                size={29}
                color="#17345F"
              />
            </TouchableOpacity>

            <Text style={styles.mobileLogo}>
              mentra
            </Text>

            <View style={styles.mobileAvatar}>
              <Ionicons
                name="person"
                size={18}
                color="#FFFFFF"
              />
            </View>

          </View>
        )}

        {/* DESKTOP HEADER */}
        {!isMobile && (
          <View style={styles.topBar}>

            <View />

            <View style={styles.userInfo}>

              <TouchableOpacity style={styles.notificationButton} onPress={onNotifications}>
                <Ionicons
                  name="notifications-outline"
                  size={23}
                  color="#607794"
                />

                {unreadCount > 0 && (
                  <View style={styles.notificationBadge}>
                    <Text style={styles.notificationText}>
                      {unreadCount}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>

              <View style={styles.userAvatar}>
                <Ionicons
                  name="person"
                  size={20}
                  color="#FFFFFF"
                />
              </View>

              <View>
                <Text style={styles.userName}>
                  {user?.name}
                </Text>

                <Text style={styles.userRole}>
                  Student
                </Text>
              </View>

              <Ionicons
                name="chevron-down"
                size={17}
                color="#70819D"
              />

            </View>
          </View>
        )}

        {/* PAGE */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            isMobile && styles.mobileContent,
          ]}
        >

          {/* PAGE HEADER */}
          <View style={styles.pageHeader}>

            <Text style={styles.pageTitle}>
              Settings
            </Text>

            <Text style={styles.pageSubtitle}>
              Manage your preferences, notifications and
              account security.
            </Text>

          </View>

          {/* NOTIFICATIONS */}
          <SettingsSection
            icon="notifications-outline"
            title="Notifications"
            description="Choose what notifications you'd like to receive."
          >

            <ToggleSetting
              icon="calendar-outline"
              title="Appointment Reminders"
              description="Get reminders before your counselling sessions."
              value={appointmentNotifications}
              onValueChange={toggleAppointmentNotifications}
            />

            <ToggleSetting
              icon="chatbubble-outline"
              title="Messages"
              description="Receive notifications when your therapist sends a message."
              value={messageNotifications}
              onValueChange={toggleMessageNotifications}
            />

            <ToggleSetting
              icon="happy-outline"
              title="Mood Reminders"
              description="Receive a gentle reminder to check in with your mood."
              value={moodReminders}
              onValueChange={setMoodReminders}
            />

            <ToggleSetting
              icon="book-outline"
              title="Resource Recommendations"
              description="Receive useful mental health resources and articles."
              value={resourceNotifications}
              onValueChange={setResourceNotifications}
            />

          </SettingsSection>

          {/* PRIVACY */}
          <SettingsSection
            icon="shield-checkmark-outline"
            title="Privacy & Security"
            description="Keep your Mentra account safe and secure."
          >

            <ActionSetting
              icon="lock-closed-outline"
              title="Change Password"
              description="Update your account password."
              onPress={() => setActiveModal("password")}
            />

            <ToggleSetting
              icon="key-outline"
              title="Two-Factor Authentication"
              description="Add an extra layer of security to your account."
              value={twoFactor}
              onValueChange={setTwoFactor}
            />

            <ActionSetting
              icon="shield-outline"
              title="Privacy Preferences"
              description="Manage how your information is used."
              onPress={() => setActiveModal("privacy")}
            />

          </SettingsSection>

          {/* APPEARANCE */}
          <SettingsSection
            icon="color-palette-outline"
            title="Appearance"
            description="Customize how Mentra looks on your device."
          >

            <ToggleSetting
              icon="moon-outline"
              title="Dark Mode"
              description="Use a darker appearance throughout the app."
              value={darkMode}
              onValueChange={toggleDarkMode}
            />

          </SettingsSection>

          {/* PREFERENCES */}
          <SettingsSection
            icon="options-outline"
            title="Preferences"
            description="Manage your language and general preferences."
          >

            <ActionSetting
              icon="language-outline"
              title="Language"
              description="English"
            />

            <ActionSetting
              icon="time-outline"
              title="Time Zone"
              description="GMT"
            />

          </SettingsSection>

          {/* HELP */}
          <SettingsSection
            icon="help-circle-outline"
            title="Help & Support"
            description="Need help? We're here for you."
          >

            <ActionSetting
              icon="chatbox-ellipses-outline"
              title="Contact Support"
              description="Get help from the Mentra support team."
              onPress={() => setActiveModal("contact")}
            />

            <ActionSetting
              icon="information-circle-outline"
              title="Frequently Asked Questions"
              description="Find answers to common questions."
              onPress={() => setActiveModal("faq")}
            />

          </SettingsSection>

          {/* ACCOUNT */}
          <View style={styles.accountCard}>

            <View style={styles.accountIcon}>
              <Ionicons
                name="log-out-outline"
                size={25}
                color="#EF5350"
              />
            </View>

            <View style={styles.accountContent}>

              <Text style={styles.accountTitle}>
                Sign Out
              </Text>

              <Text style={styles.accountDescription}>
                Sign out of your Mentra account on this device.
              </Text>

            </View>

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={onLogout}
            >
              <Text style={styles.logoutText}>
                Log Out
              </Text>
            </TouchableOpacity>

          </View>

          {/* VERSION */}
          <Text style={styles.versionText}>
            Mentra • Student Wellness Platform
          </Text>

        </ScrollView>

      </View>

      <TermsModal visible={activeModal === "terms"} onClose={() => setActiveModal(null)} />
      <PrivacyModal visible={activeModal === "privacy"} onClose={() => setActiveModal(null)} />
      <FAQModal visible={activeModal === "faq"} onClose={() => setActiveModal(null)} />
      <ContactSupportModal visible={activeModal === "contact"} onClose={() => setActiveModal(null)} />
      <ChangePasswordModal visible={activeModal === "password"} onClose={() => setActiveModal(null)} />
    </View>
  );
}


/* SETTINGS SECTION */

function SettingsSection({
  icon,
  title,
  description,
  children,
}) {
  return (
    <View style={styles.sectionCard}>

      <View style={styles.sectionHeader}>

        <View style={styles.sectionIcon}>
          <Ionicons
            name={icon}
            size={23}
            color="#42C4BE"
          />
        </View>

        <View style={styles.sectionHeaderText}>

          <Text style={styles.sectionTitle}>
            {title}
          </Text>

          <Text style={styles.sectionDescription}>
            {description}
          </Text>

        </View>

      </View>

      <View>
        {children}
      </View>

    </View>
  );
}


/* TOGGLE SETTING */

function ToggleSetting({
  icon,
  title,
  description,
  value,
  onValueChange,
}) {
  return (
    <View style={styles.settingItem}>

      <View style={styles.settingIcon}>
        <Ionicons
          name={icon}
          size={20}
          color="#607794"
        />
      </View>

      <View style={styles.settingContent}>

        <Text style={styles.settingTitle}>
          {title}
        </Text>

        <Text style={styles.settingDescription}>
          {description}
        </Text>

      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: "#D9E3EA",
          true: "#A6E7E2",
        }}
        thumbColor={
          value
            ? "#42C4BE"
            : "#FFFFFF"
        }
      />

    </View>
  );
}


/* ACTION SETTING */

function ActionSetting({
  icon,
  title,
  description,
  onPress,
}) {
  return (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>

      <View style={styles.settingIcon}>
        <Ionicons
          name={icon}
          size={20}
          color="#607794"
        />
      </View>

      <View style={styles.settingContent}>

        <Text style={styles.settingTitle}>
          {title}
        </Text>

        <Text style={styles.settingDescription}>
          {description}
        </Text>

      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#9AA8B9"
      />

    </TouchableOpacity>
  );
}


/* SIDEBAR */

function SidebarItem({
  icon,
  title,
  active,
  danger,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.sidebarItem,
        active && styles.sidebarItemActive,
      ]}
      onPress={onPress}
    >

      <Ionicons
        name={icon}
        size={23}
        color={
          danger
            ? "#EF5350"
            : active
            ? "#17345F"
            : "#70819D"
        }
      />

      <Text
        style={[
          styles.sidebarText,
          active && styles.sidebarTextActive,
          danger && styles.sidebarTextDanger,
        ]}
      >
        {title}
      </Text>

    </TouchableOpacity>
  );
}


/* STYLES */

const styles = StyleSheet.create({

  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#F8FCFC",
  },

  /* SIDEBAR */

  sidebar: {
    width: 270,
    backgroundColor: "#FFFFFF",
    borderRightWidth: 1,
    borderRightColor: "#E7EEF3",
  },

 logo: {
    width: 160,
    height: 65,
    alignSelf: "center",
    marginBottom: 25,
  },

  sidebarContent: {
    paddingHorizontal: 18,
    paddingBottom: 20,
    flexGrow: 1,
  },

  sidebarItem: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    borderRadius: 14,
    marginBottom: 5,
  },

  sidebarItemActive: {
    backgroundColor: "#EAF9F8",
  },

  sidebarText: {
    fontSize: 16,
    color: "#526B8C",
    marginLeft: 18,
  },

  sidebarTextActive: {
    color: "#17345F",
    fontWeight: "600",
  },

  sidebarTextDanger: {
    color: "#EF5350",
  },

  sidebarSpacer: {
    flex: 1,
    minHeight: 40,
  },

  /* MAIN */

  mainContent: {
    flex: 1,
  },

  mobileMainContent: {
    width: "100%",
  },

  topBar: {
    height: 90,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 35,
  },

  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  notificationButton: {
    position: "relative",
    marginRight: 8,
  },

  notificationBadge: {
    position: "absolute",
    top: -8,
    right: -8,
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: "#7466E8",
    justifyContent: "center",
    alignItems: "center",
  },

  notificationText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },

  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#42C4BE",
    justifyContent: "center",
    alignItems: "center",
  },

  userName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#17345F",
  },

  userRole: {
    fontSize: 13,
    color: "#70819D",
  },

  /* CONTENT */

  content: {
    padding: 35,
    paddingBottom: 60,
  },

  mobileContent: {
    paddingTop: 85,
    paddingHorizontal: 18,
  },

  pageHeader: {
    marginBottom: 25,
  },

  pageTitle: {
    fontSize: 30,
    fontWeight: "700",
    color: "#17345F",
  },

  pageSubtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: "#70819D",
    marginTop: 7,
    maxWidth: 700,
  },

  /* SECTION */

  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 20,
    padding: 25,
    marginBottom: 20,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  sectionIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#EAF9F7",
    justifyContent: "center",
    alignItems: "center",
  },

  sectionHeaderText: {
    marginLeft: 14,
    flex: 1,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#17345F",
  },

  sectionDescription: {
    fontSize: 13,
    color: "#8192AA",
    marginTop: 4,
  },

  /* SETTING */

  settingItem: {
    minHeight: 72,
    borderTopWidth: 1,
    borderTopColor: "#EDF2F5",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
  },

  settingIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#F5F8FA",
    justifyContent: "center",
    alignItems: "center",
  },

  settingContent: {
    flex: 1,
    marginLeft: 14,
    marginRight: 15,
  },

  settingTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#17345F",
  },

  settingDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: "#8192AA",
    marginTop: 3,
  },

  /* ACCOUNT */

  accountCard: {
    backgroundColor: "#FFF8F8",
    borderWidth: 1,
    borderColor: "#F4DCDC",
    borderRadius: 18,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },

  accountIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#FDECEC",
    justifyContent: "center",
    alignItems: "center",
  },

  accountContent: {
    flex: 1,
    marginLeft: 14,
    marginRight: 15,
  },

  accountTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#17345F",
  },

  accountDescription: {
    fontSize: 12,
    color: "#8192AA",
    marginTop: 4,
  },

  logoutButton: {
    borderWidth: 1,
    borderColor: "#EF5350",
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 18,
  },

  logoutText: {
    color: "#EF5350",
    fontSize: 13,
    fontWeight: "700",
  },

  versionText: {
    textAlign: "center",
    fontSize: 12,
    color: "#A0ADBC",
    marginTop: 25,
  },

  /* MOBILE */

  mobileHeader: {
    position: "absolute",
    zIndex: 10,
    top: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E7EEF3",
  },

  mobileLogo: {
    fontSize: 25,
    fontWeight: "700",
    color: "#42C4BE",
  },

  mobileAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#42C4BE",
    justifyContent: "center",
    alignItems: "center",
  },

});