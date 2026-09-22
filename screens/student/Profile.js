import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPatch } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useUnreadCount } from "../../hooks/useUnreadCount";
import Avatar from "../../components/Avatar";
import { pickAndUploadAvatar } from "../../utils/avatarUpload";

export default function Profile({
  onDashboard,
  onTherapists,
  onAppointments,
  onMessages,
  onResources,
  onMoodTracker,
  onSettings,
  onLogout,
  onNotifications,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;
  const { setUser: setAuthUser } = useAuth();
  const unreadCount = useUnreadCount();

  const [editing, setEditing] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [university, setUniversity] = useState("");
  const [programme, setProgramme] = useState("");
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  useEffect(() => {
    apiGet("/profile").then(({ user }) => {
      setName(user.name);
      setEmail(user.email);
      setPhone(user.phone || "");
      setUniversity(user.university || "");
      setProgramme(user.programme || "");
      setAvatarUrl(user.avatarUrl || null);
    });
  }, []);

  const handleChangePhoto = async () => {
    setUploadingPhoto(true);
    try {
      const user = await pickAndUploadAvatar();
      if (user) {
        setAvatarUrl(user.avatarUrl || null);
        setAuthUser(user);
      }
    } catch (e) {
      console.error("Avatar upload failed:", e.message);
    } finally {
      setUploadingPhoto(false);
    }
  };

  const saveProfile = async () => {
    const { user } = await apiPatch("/profile", { name, email, phone, university, programme });
    setAuthUser(user);
    setEditing(false);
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
              active
            />

            <SidebarItem
              icon="settings-outline"
              title="Settings"
              onPress={onSettings}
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

            <View style={styles.mobileAvatarSmall}>
              <Ionicons
                name="person"
                size={18}
                color="#FFFFFF"
              />
            </View>

          </View>
        )}

        {/* DESKTOP TOP BAR */}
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
                  {name}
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

        {/* PAGE CONTENT */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            isMobile && styles.mobileContent,
          ]}
        >

          {/* PAGE TITLE */}
          <View style={styles.pageHeader}>

            <View>
              <Text style={styles.pageTitle}>
                My Profile
              </Text>

              <Text style={styles.pageSubtitle}>
                Manage your personal information and account
                preferences.
              </Text>
            </View>

            {!editing ? (
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => setEditing(true)}
              >
                <Ionicons
                  name="create-outline"
                  size={18}
                  color="#FFFFFF"
                />

                <Text style={styles.editButtonText}>
                  Edit Profile
                </Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.actionButtons}>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setEditing(false)}
                >
                  <Text style={styles.cancelButtonText}>
                    Cancel
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={saveProfile}
                >
                  <Ionicons
                    name="checkmark-outline"
                    size={18}
                    color="#FFFFFF"
                  />

                  <Text style={styles.saveButtonText}>
                    Save Changes
                  </Text>
                </TouchableOpacity>

              </View>
            )}

          </View>

          {/* PROFILE CARD */}
          <View style={styles.profileCard}>

            <View style={styles.profileTop}>

              <View style={styles.largeAvatar}>
                <Avatar avatarUrl={avatarUrl} size={105} backgroundColor="#42C4BE" />

                {editing && (
                  <TouchableOpacity style={styles.cameraButton} onPress={handleChangePhoto} disabled={uploadingPhoto}>
                    {uploadingPhoto ? (
                      <ActivityIndicator size="small" color="#FFFFFF" />
                    ) : (
                      <Ionicons
                        name="camera-outline"
                        size={16}
                        color="#FFFFFF"
                      />
                    )}
                  </TouchableOpacity>
                )}
              </View>

              <View style={styles.profileIdentity}>

                <Text style={styles.profileName}>
                  {name}
                </Text>

                <Text style={styles.profileRole}>
                  Student
                </Text>

                <View style={styles.verifiedRow}>
                  <Ionicons
                    name="checkmark-circle"
                    size={16}
                    color="#42C4BE"
                  />

                  <Text style={styles.verifiedText}>
                    Account verified
                  </Text>
                </View>

              </View>

            </View>

          </View>

          {/* PERSONAL INFORMATION */}
          <View style={styles.sectionCard}>

            <View style={styles.sectionHeader}>

              <View>
                <Text style={styles.sectionTitle}>
                  Personal Information
                </Text>

                <Text style={styles.sectionSubtitle}>
                  Your basic account information
                </Text>
              </View>

              <Ionicons
                name="person-circle-outline"
                size={28}
                color="#42C4BE"
              />

            </View>

            <View
              style={[
                styles.formGrid,
                isMobile && styles.formGridMobile,
              ]}
            >

              <ProfileField
                label="Full Name"
                icon="person-outline"
                value={name}
                editing={editing}
                onChangeText={setName}
              />

              <ProfileField
                label="Email Address"
                icon="mail-outline"
                value={email}
                editing={editing}
                onChangeText={setEmail}
              />

              <ProfileField
                label="Phone Number"
                icon="call-outline"
                value={phone}
                editing={editing}
                onChangeText={setPhone}
              />

              <ProfileField
                label="University"
                icon="school-outline"
                value={university}
                editing={editing}
                onChangeText={setUniversity}
              />

              <ProfileField
                label="Programme"
                icon="book-outline"
                value={programme}
                editing={editing}
                onChangeText={setProgramme}
              />

            </View>

          </View>

          {/* ACCOUNT SETTINGS */}
          <View style={styles.sectionCard}>

            <View style={styles.sectionHeader}>

              <View>
                <Text style={styles.sectionTitle}>
                  Account & Privacy
                </Text>

                <Text style={styles.sectionSubtitle}>
                  Manage your account security and preferences
                </Text>
              </View>

              <Ionicons
                name="shield-checkmark-outline"
                size={27}
                color="#42C4BE"
              />

            </View>

            <SettingsItem
              icon="lock-closed-outline"
              title="Change Password"
              description="Update your account password"
            />

            <SettingsItem
              icon="notifications-outline"
              title="Notification Preferences"
              description="Choose how you receive notifications"
            />

            <SettingsItem
              icon="shield-checkmark-outline"
              title="Privacy & Security"
              description="Manage your privacy and security settings"
            />

            <SettingsItem
              icon="document-text-outline"
              title="Terms & Conditions"
              description="Review Mentra's terms and conditions"
            />

          </View>

          {/* DANGER ZONE */}
          <View style={styles.dangerCard}>

            <View style={styles.dangerIcon}>
              <Ionicons
                name="log-out-outline"
                size={24}
                color="#EF5350"
              />
            </View>

            <View style={styles.dangerContent}>

              <Text style={styles.dangerTitle}>
                Sign Out
              </Text>

              <Text style={styles.dangerText}>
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

        </ScrollView>

      </View>
    </View>
  );
}


/* PROFILE FIELD */

function ProfileField({
  label,
  icon,
  value,
  editing,
  onChangeText,
}) {
  return (
    <View style={styles.fieldContainer}>

      <Text style={styles.fieldLabel}>
        {label}
      </Text>

      <View
        style={[
          styles.inputContainer,
          editing && styles.inputEditing,
        ]}
      >

        <Ionicons
          name={icon}
          size={19}
          color="#8192AA"
        />

        {editing ? (
          <TextInput
            value={value}
            onChangeText={onChangeText}
            style={styles.input}
            placeholderTextColor="#91A0B7"
          />
        ) : (
          <Text style={styles.inputText}>
            {value}
          </Text>
        )}

      </View>

    </View>
  );
}


/* SETTINGS ITEM */

function SettingsItem({
  icon,
  title,
  description,
}) {
  return (
    <TouchableOpacity style={styles.settingsItem}>

      <View style={styles.settingsIcon}>
        <Ionicons
          name={icon}
          size={21}
          color="#42C4BE"
        />
      </View>

      <View style={styles.settingsText}>
        <Text style={styles.settingsTitle}>
          {title}
        </Text>

        <Text style={styles.settingsDescription}>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 25,
    gap: 20,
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
  },

  editButton: {
    backgroundColor: "#42C4BE",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  editButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  actionButtons: {
    flexDirection: "row",
    gap: 10,
  },

  cancelButton: {
    borderWidth: 1,
    borderColor: "#D9E3EA",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
  },

  cancelButtonText: {
    color: "#607794",
    fontSize: 14,
    fontWeight: "600",
  },

  saveButton: {
    backgroundColor: "#42C4BE",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  /* PROFILE */

  profileCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 20,
    padding: 28,
    marginBottom: 22,
  },

  profileTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  largeAvatar: {
    width: 105,
    height: 105,
    borderRadius: 53,
    backgroundColor: "#42C4BE",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  cameraButton: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 31,
    height: 31,
    borderRadius: 16,
    backgroundColor: "#17345F",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  profileIdentity: {
    marginLeft: 25,
  },

  profileName: {
    fontSize: 25,
    fontWeight: "700",
    color: "#17345F",
  },

  profileRole: {
    fontSize: 14,
    color: "#70819D",
    marginTop: 4,
  },

  verifiedRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 9,
    gap: 5,
  },

  verifiedText: {
    fontSize: 12,
    color: "#35B879",
    fontWeight: "600",
  },

  /* SECTION CARD */

  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 20,
    padding: 28,
    marginBottom: 22,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#17345F",
  },

  sectionSubtitle: {
    fontSize: 13,
    color: "#8192AA",
    marginTop: 5,
  },

  /* FORM */

  formGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
  },

  formGridMobile: {
    flexDirection: "column",
  },

  fieldContainer: {
    flex: 1,
    minWidth: 280,
  },

  fieldLabel: {
    fontSize: 13,
    color: "#526B8C",
    fontWeight: "600",
    marginBottom: 8,
  },

  inputContainer: {
    height: 50,
    borderWidth: 1,
    borderColor: "#E1E9EF",
    backgroundColor: "#F9FBFC",
    borderRadius: 12,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  inputEditing: {
    borderColor: "#42C4BE",
    backgroundColor: "#FFFFFF",
  },

  inputText: {
    flex: 1,
    color: "#17345F",
    fontSize: 14,
  },

  input: {
    flex: 1,
    color: "#17345F",
    fontSize: 14,
    outlineStyle: "none",
  },

  /* SETTINGS */

  settingsItem: {
    minHeight: 70,
    borderTopWidth: 1,
    borderTopColor: "#EDF2F5",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
  },

  settingsIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#EAF9F7",
    justifyContent: "center",
    alignItems: "center",
  },

  settingsText: {
    flex: 1,
    marginLeft: 14,
  },

  settingsTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#17345F",
  },

  settingsDescription: {
    fontSize: 12,
    color: "#8192AA",
    marginTop: 3,
  },

  /* DANGER */

  dangerCard: {
    backgroundColor: "#FFF8F8",
    borderWidth: 1,
    borderColor: "#F4DCDC",
    borderRadius: 18,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },

  dangerIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#FDECEC",
    justifyContent: "center",
    alignItems: "center",
  },

  dangerContent: {
    flex: 1,
    marginLeft: 14,
  },

  dangerTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#17345F",
  },

  dangerText: {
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

  mobileAvatarSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#42C4BE",
    justifyContent: "center",
    alignItems: "center",
  },
});