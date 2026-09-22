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
import { PrivacyModal, TermsModal } from "../../components/LegalModals";
import ContactSupportModal from "../../components/ContactSupportModal";

export default function CounsellorSettings({
  onDashboard,
  onAppointments,
  onStudents,
  onMessages,
  onAvailability,
  onProfile,
  onLogout,
  onNotifications,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;
  const { user } = useAuth();
  const unreadCount = useUnreadCount();

  const [activeModal, setActiveModal] = useState(null); // "privacy" | "contact" | "terms" | null

  const [notifications, setNotifications] = useState(true);
  const [appointmentReminders, setAppointmentReminders] =
    useState(true);
  const [messageNotifications, setMessageNotifications] =
    useState(true);
  const [emailNotifications, setEmailNotifications] =
    useState(false);
  const [onlineStatus, setOnlineStatus] = useState(true);

  useEffect(() => {
    apiGet("/profile").then(({ user }) => {
      setAppointmentReminders(user.notifyAppointments);
      setMessageNotifications(user.notifyMessages);
      setEmailNotifications(user.notifyEmail);
      setOnlineStatus(user.acceptingAppointments);
    });
  }, []);

  const updateNotificationSetting = (field, value) => {
    apiPatch("/profile/notification-settings", { [field]: value });
  };

  const toggleAppointmentReminders = (value) => {
    setAppointmentReminders(value);
    updateNotificationSetting("notifyAppointments", value);
  };

  const toggleMessageNotifications = (value) => {
    setMessageNotifications(value);
    updateNotificationSetting("notifyMessages", value);
  };

  const toggleEmailNotifications = (value) => {
    setEmailNotifications(value);
    updateNotificationSetting("notifyEmail", value);
  };

  const toggleAccepting = (value) => {
    setOnlineStatus(value);
    apiPatch("/availability/accepting", { acceptingAppointments: value });
  };

  return (
    <View style={styles.container}>

      {/* SIDEBAR */}

      {!isMobile && (
        <View style={styles.sidebar}>

          <View style={styles.logoContainer}>
            <Image
              source={require("../../assets/images/mentra-logo.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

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
              icon="calendar-outline"
              title="Appointments"
              onPress={onAppointments}
            />

            <SidebarItem
              icon="people-outline"
              title="Students"
              onPress={onStudents}
            />

            <SidebarItem
              icon="chatbubble-outline"
              title="Messages"
              onPress={onMessages}
            />

            <SidebarItem
              icon="time-outline"
              title="Availability"
              onPress={onAvailability}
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

      {/* MAIN */}

      <View style={styles.mainContent}>

        {/* MOBILE HEADER */}

        {isMobile && (
          <View style={styles.mobileHeader}>
            <TouchableOpacity onPress={onDashboard}>
              <Ionicons
                name="arrow-back-outline"
                size={25}
                color="#17345F"
              />
            </TouchableOpacity>

            <Text style={styles.mobileTitle}>
              Settings
            </Text>

            <View style={styles.mobileAvatar}>
              <Ionicons
                name="person"
                size={17}
                color="#FFFFFF"
              />
            </View>
          </View>
        )}

        {/* DESKTOP HEADER */}

        {!isMobile && (
          <View style={styles.topBar}>
            <Text style={styles.topBarTitle}>
              Settings
            </Text>

            <View style={styles.userInfo}>
              <TouchableOpacity style={{ position: "relative" }} onPress={onNotifications}>
                <Ionicons
                  name="notifications-outline"
                  size={23}
                  color="#607794"
                />
                {unreadCount > 0 && (
                  <View style={styles.notificationBadge}>
                    <Text style={styles.notificationBadgeText}>{unreadCount}</Text>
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
                  Counsellor
                </Text>
              </View>
            </View>
          </View>
        )}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            isMobile && styles.mobileContent,
          ]}
        >

          {/* HEADER */}

          <View style={styles.pageHeader}>
            <Text style={styles.pageTitle}>
              Settings
            </Text>

            <Text style={styles.pageSubtitle}>
              Manage your account, notifications and counselling preferences.
            </Text>
          </View>

          {/* ACCOUNT */}

          <SettingsSection
            icon="person-outline"
            title="Account"
            subtitle="Manage your counsellor account"
          >
            <SettingsRow
              icon="person-circle-outline"
              title="Profile Information"
              description="Update your name, bio and professional information"
              onPress={onProfile}
            />

            <SettingsRow
              icon="lock-closed-outline"
              title="Change Password"
              description="Update your account password"
              onPress={() => {}}
            />
          </SettingsSection>

          {/* NOTIFICATIONS */}

          <SettingsSection
            icon="notifications-outline"
            title="Notifications"
            subtitle="Choose how you receive notifications"
          >
            <ToggleRow
              icon="notifications-outline"
              title="Push Notifications"
              description="Receive important notifications from Mentra"
              value={notifications}
              onValueChange={setNotifications}
            />

            <ToggleRow
              icon="calendar-outline"
              title="Appointment Reminders"
              description="Get reminders about upcoming sessions"
              value={appointmentReminders}
              onValueChange={toggleAppointmentReminders}
            />

            <ToggleRow
              icon="chatbubble-outline"
              title="Message Notifications"
              description="Receive notifications when students message you"
              value={messageNotifications}
              onValueChange={toggleMessageNotifications}
            />

            <ToggleRow
              icon="mail-outline"
              title="Email Notifications"
              description="Receive selected updates by email"
              value={emailNotifications}
              onValueChange={toggleEmailNotifications}
            />
          </SettingsSection>

          {/* COUNSELLING */}

          <SettingsSection
            icon="calendar-outline"
            title="Counselling Preferences"
            subtitle="Control your counselling availability"
          >
            <ToggleRow
              icon="radio-outline"
              title="Accept New Appointments"
              description="Allow students to request new appointments"
              value={onlineStatus}
              onValueChange={toggleAccepting}
            />

            <SettingsRow
              icon="time-outline"
              title="Availability"
              description="Manage your working days and appointment times"
              onPress={onAvailability}
            />
          </SettingsSection>

          {/* PRIVACY */}

          <SettingsSection
            icon="shield-checkmark-outline"
            title="Privacy & Security"
            subtitle="Manage your privacy and security"
          >
            <SettingsRow
              icon="shield-outline"
              title="Privacy Settings"
              description="Control how your information is shared"
              onPress={() => setActiveModal("privacy")}
            />

            <SettingsRow
              icon="eye-outline"
              title="Student Information"
              description="Manage visibility of your professional information"
              onPress={() => setActiveModal("privacy")}
            />
          </SettingsSection>

          {/* HELP */}

          <SettingsSection
            icon="help-circle-outline"
            title="Help & Support"
            subtitle="Need assistance?"
          >
            <SettingsRow
              icon="chatbox-ellipses-outline"
              title="Contact Support"
              description="Get help from the Mentra support team"
              onPress={() => setActiveModal("contact")}
            />

            <SettingsRow
              icon="document-text-outline"
              title="Terms & Privacy Policy"
              description="Read Mentra's terms and privacy information"
              onPress={() => setActiveModal("terms")}
            />
          </SettingsSection>

          {/* LOGOUT */}

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={onLogout}
          >
            <Ionicons
              name="log-out-outline"
              size={20}
              color="#EF5350"
            />

            <Text style={styles.logoutText}>
              Log Out
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </View>

      <PrivacyModal visible={activeModal === "privacy"} onClose={() => setActiveModal(null)} />
      <TermsModal visible={activeModal === "terms"} onClose={() => setActiveModal(null)} />
      <ContactSupportModal visible={activeModal === "contact"} onClose={() => setActiveModal(null)} />
    </View>
  );
}


/* SIDEBAR ITEM */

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


/* SETTINGS SECTION */

function SettingsSection({
  icon,
  title,
  subtitle,
  children,
}) {
  return (
    <View style={styles.section}>

      <View style={styles.sectionHeader}>

        <View style={styles.sectionIcon}>
          <Ionicons
            name={icon}
            size={21}
            color="#42C4BE"
          />
        </View>

        <View>
          <Text style={styles.sectionTitle}>
            {title}
          </Text>

          <Text style={styles.sectionSubtitle}>
            {subtitle}
          </Text>
        </View>

      </View>

      <View style={styles.sectionContent}>
        {children}
      </View>

    </View>
  );
}


/* NORMAL SETTINGS ROW */

function SettingsRow({
  icon,
  title,
  description,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.settingsRow}
      onPress={onPress}
    >
      <View style={styles.rowIcon}>
        <Ionicons
          name={icon}
          size={20}
          color="#607794"
        />
      </View>

      <View style={styles.rowContent}>
        <Text style={styles.rowTitle}>
          {title}
        </Text>

        <Text style={styles.rowDescription}>
          {description}
        </Text>
      </View>

      <Ionicons
        name="chevron-forward-outline"
        size={19}
        color="#9AA8B9"
      />
    </TouchableOpacity>
  );
}


/* TOGGLE ROW */

function ToggleRow({
  icon,
  title,
  description,
  value,
  onValueChange,
}) {
  return (
    <View style={styles.settingsRow}>

      <View style={styles.rowIcon}>
        <Ionicons
          name={icon}
          size={20}
          color="#607794"
        />
      </View>

      <View style={styles.rowContent}>
        <Text style={styles.rowTitle}>
          {title}
        </Text>

        <Text style={styles.rowDescription}>
          {description}
        </Text>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: "#D9E2E8",
          true: "#A9E5E1",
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

  logoContainer: {
    paddingHorizontal: 40,
    paddingTop: 32,
    paddingBottom: 25,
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

  topBar: {
    height: 90,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 35,
    borderBottomWidth: 1,
    borderBottomColor: "#E7EEF3",
  },

  topBarTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#17345F",
  },

  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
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
    marginTop: 2,
  },

  notificationBadge: {
    position: "absolute",
    top: -8,
    right: -8,
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: "#7466E8",
    justifyContent: "center",
    alignItems: "center",
  },

  notificationBadgeText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "700",
  },

  /* CONTENT */

  content: {
    padding: 35,
    paddingBottom: 60,
    maxWidth: 1000,
  },

  mobileContent: {
    paddingTop: 90,
    paddingHorizontal: 18,
  },

  pageHeader: {
    marginBottom: 25,
  },

  pageTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#17345F",
  },

  pageSubtitle: {
    fontSize: 14,
    color: "#70819D",
    marginTop: 7,
  },

  /* SECTIONS */

  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#DFE9EF",
    marginBottom: 18,
    overflow: "hidden",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#EDF2F5",
  },

  sectionIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#EAF9F8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#17345F",
  },

  sectionSubtitle: {
    fontSize: 11,
    color: "#8192AA",
    marginTop: 3,
  },

  sectionContent: {
    paddingHorizontal: 20,
  },

  /* ROWS */

  settingsRow: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#EDF2F5",
    paddingVertical: 12,
  },

  rowIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#F4F7F9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },

  rowContent: {
    flex: 1,
    paddingRight: 12,
  },

  rowTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#17345F",
  },

  rowDescription: {
    fontSize: 10,
    color: "#8192AA",
    marginTop: 4,
    lineHeight: 15,
  },

  /* LOGOUT */

  logoutButton: {
    height: 52,
    borderWidth: 1,
    borderColor: "#F1D7D7",
    backgroundColor: "#FFF9F9",
    borderRadius: 13,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
    marginBottom: 30,
    gap: 8,
  },

  logoutText: {
    color: "#EF5350",
    fontSize: 13,
    fontWeight: "700",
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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E7EEF3",
  },

  mobileTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#17345F",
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
