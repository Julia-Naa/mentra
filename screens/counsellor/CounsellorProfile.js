import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPatch } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useUnreadCount } from "../../hooks/useUnreadCount";
import Avatar from "../../components/Avatar";
import { pickAndUploadAvatar } from "../../utils/avatarUpload";

export default function CounsellorProfile({
  onDashboard,
  onAppointments,
  onStudents,
  onMessages,
  onAvailability,
  onSettings,
  onLogout,
  onNotifications,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;
  const { user: authUser, setUser: setAuthUser } = useAuth();
  const unreadCount = useUnreadCount();

  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [experience, setExperience] = useState("");
  const [bio, setBio] = useState("");
  const [specializations, setSpecializations] = useState("");
  const [qualifications, setQualifications] = useState("");
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  useEffect(() => {
    apiGet("/profile").then(({ user }) => {
      setName(user.name);
      setTitle(user.title || "");
      setEmail(user.email);
      setPhone(user.phone || "");
      setExperience(user.experienceYears != null ? String(user.experienceYears) : "");
      setBio(user.bio || "");
      setSpecializations(user.specializations.join(", "));
      setQualifications(user.qualifications.join(", "));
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
    const { user } = await apiPatch("/profile", {
      name,
      email,
      title,
      phone,
      experienceYears: experience ? Number(experience) : null,
      bio,
      specializations: specializations.split(",").map((s) => s.trim()).filter(Boolean),
      qualifications: qualifications.split(",").map((s) => s.trim()).filter(Boolean),
    });
    setAuthUser(user);
    setSaved(true);
    setEditing(false);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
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
              active
            />

            <SidebarItem
              icon="settings-outline"
              title="Settings"
              onPress={onSettings}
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
              Profile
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
              Profile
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
                  {authUser?.name}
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

          {/* PROFILE HEADER */}

          <View style={styles.profileCard}>

            <View style={styles.profileTop}>

              <View style={styles.profilePhotoContainer}>

                <View style={styles.profilePhoto}>
                  <Avatar avatarUrl={avatarUrl} size={100} backgroundColor="#42C4BE" />
                </View>

                {editing && (
                  <TouchableOpacity
                    style={styles.cameraButton}
                    onPress={handleChangePhoto}
                    disabled={uploadingPhoto}
                  >
                    {uploadingPhoto ? (
                      <ActivityIndicator size="small" color="#FFFFFF" />
                    ) : (
                      <Ionicons
                        name="camera"
                        size={16}
                        color="#FFFFFF"
                      />
                    )}
                  </TouchableOpacity>
                )}

              </View>

              <View style={styles.profileIdentity}>

                {editing ? (
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    style={styles.nameInput}
                  />
                ) : (
                  <Text style={styles.profileName}>
                    {name}
                  </Text>
                )}

                {editing ? (
                  <TextInput
                    value={title}
                    onChangeText={setTitle}
                    style={styles.titleInput}
                  />
                ) : (
                  <Text style={styles.profileTitle}>
                    {title}
                  </Text>
                )}

                <View style={styles.verifiedBadge}>
                  <Ionicons
                    name="checkmark-circle"
                    size={15}
                    color="#35A86C"
                  />

                  <Text style={styles.verifiedText}>
                    Verified Counsellor
                  </Text>
                </View>

              </View>

              {!editing && (
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => setEditing(true)}
                >
                  <Ionicons
                    name="create-outline"
                    size={17}
                    color="#17345F"
                  />

                  <Text style={styles.editButtonText}>
                    Edit Profile
                  </Text>
                </TouchableOpacity>
              )}

            </View>

          </View>

          {/* PERSONAL INFORMATION */}

          <View style={styles.card}>

            <View style={styles.cardHeader}>

              <View style={styles.sectionIcon}>
                <Ionicons
                  name="person-outline"
                  size={21}
                  color="#42C4BE"
                />
              </View>

              <View>
                <Text style={styles.cardTitle}>
                  Personal Information
                </Text>

                <Text style={styles.cardSubtitle}>
                  Your contact and professional information
                </Text>
              </View>

            </View>

            <View style={styles.formGrid}>

              <ProfileField
                label="Full Name"
                value={name}
                editing={editing}
                onChangeText={setName}
              />

              <ProfileField
                label="Professional Title"
                value={title}
                editing={editing}
                onChangeText={setTitle}
              />

              <ProfileField
                label="Email Address"
                value={email}
                editing={editing}
                onChangeText={setEmail}
                keyboardType="email-address"
              />

              <ProfileField
                label="Phone Number"
                value={phone}
                editing={editing}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />

              <ProfileField
                label="Years of Experience"
                value={experience}
                editing={editing}
                onChangeText={setExperience}
                keyboardType="numeric"
              />

            </View>

          </View>

          {/* ABOUT */}

          <View style={styles.card}>

            <View style={styles.cardHeader}>

              <View style={styles.sectionIcon}>
                <Ionicons
                  name="information-circle-outline"
                  size={21}
                  color="#42C4BE"
                />
              </View>

              <View>
                <Text style={styles.cardTitle}>
                  About You
                </Text>

                <Text style={styles.cardSubtitle}>
                  Tell students a little about yourself
                </Text>
              </View>

            </View>

            <Text style={styles.fieldLabel}>
              Professional Bio
            </Text>

            {editing ? (
              <TextInput
                value={bio}
                onChangeText={setBio}
                multiline
                textAlignVertical="top"
                style={styles.bioInput}
              />
            ) : (
              <Text style={styles.bioText}>
                {bio}
              </Text>
            )}

          </View>

          {/* PROFESSIONAL DETAILS */}

          <View style={styles.card}>

            <View style={styles.cardHeader}>

              <View style={styles.sectionIcon}>
                <Ionicons
                  name="school-outline"
                  size={21}
                  color="#42C4BE"
                />
              </View>

              <View>
                <Text style={styles.cardTitle}>
                  Professional Details
                </Text>

                <Text style={styles.cardSubtitle}>
                  Your qualifications and areas of support
                </Text>
              </View>

            </View>

            <Text style={styles.fieldLabel}>
              Specializations
            </Text>

            {editing ? (
              <TextInput
                value={specializations}
                onChangeText={setSpecializations}
                style={styles.textInput}
              />
            ) : (
              <View style={styles.tagsContainer}>
                {specializations
                  .split(",")
                  .map((item, index) => (
                    <View
                      key={index}
                      style={styles.tag}
                    >
                      <Text style={styles.tagText}>
                        {item.trim()}
                      </Text>
                    </View>
                  ))}
              </View>
            )}

            <Text style={styles.fieldLabel}>
              Qualifications
            </Text>

            {editing ? (
              <TextInput
                value={qualifications}
                onChangeText={setQualifications}
                style={styles.textInput}
              />
            ) : (
              <Text style={styles.qualificationText}>
                {qualifications}
              </Text>
            )}

          </View>

          {/* ACTIONS */}

          {editing && (
            <View style={styles.actions}>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setEditing(false)}
              >
                <Text style={styles.cancelText}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={saveProfile}
              >
                <Ionicons
                  name="checkmark-outline"
                  size={19}
                  color="#FFFFFF"
                />

                <Text style={styles.saveText}>
                  Save Changes
                </Text>
              </TouchableOpacity>

            </View>
          )}

          {saved && (
            <View style={styles.savedMessage}>

              <Ionicons
                name="checkmark-circle"
                size={19}
                color="#35A86C"
              />

              <Text style={styles.savedText}>
                Profile updated successfully
              </Text>

            </View>
          )}

        </ScrollView>
      </View>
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


/* PROFILE FIELD */

function ProfileField({
  label,
  value,
  editing,
  onChangeText,
  keyboardType,
}) {
  return (
    <View style={styles.field}>

      <Text style={styles.fieldLabel}>
        {label}
      </Text>

      {editing ? (
        <TextInput
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          style={styles.textInput}
        />
      ) : (
        <Text style={styles.fieldValue}>
          {value}
        </Text>
      )}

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
    maxWidth: 1050,
  },

  mobileContent: {
    paddingTop: 90,
    paddingHorizontal: 18,
  },

  /* PROFILE HEADER */

  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#DFE9EF",
    padding: 28,
    marginBottom: 20,
  },

  profileTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  profilePhotoContainer: {
    position: "relative",
  },

  profilePhoto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#42C4BE",
    justifyContent: "center",
    alignItems: "center",
  },

  cameraButton: {
    position: "absolute",
    right: 0,
    bottom: 2,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#17345F",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  profileIdentity: {
    flex: 1,
    marginLeft: 20,
  },

  profileName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#17345F",
  },

  profileTitle: {
    fontSize: 14,
    color: "#607794",
    marginTop: 5,
  },

  nameInput: {
    fontSize: 22,
    fontWeight: "700",
    color: "#17345F",
    borderBottomWidth: 1,
    borderBottomColor: "#42C4BE",
    paddingVertical: 4,
    outlineStyle: "none",
  },

  titleInput: {
    fontSize: 14,
    color: "#607794",
    borderBottomWidth: 1,
    borderBottomColor: "#DDE7EC",
    paddingVertical: 4,
    marginTop: 5,
    outlineStyle: "none",
  },

  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EAF8F0",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginTop: 10,
  },

  verifiedText: {
    fontSize: 10,
    color: "#35A86C",
    fontWeight: "700",
    marginLeft: 5,
  },

  editButton: {
    height: 42,
    paddingHorizontal: 15,
    borderRadius: 10,
    backgroundColor: "#EEF8F8",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  editButtonText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#17345F",
  },

  /* CARDS */

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#DFE9EF",
    padding: 25,
    marginBottom: 20,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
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

  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#17345F",
  },

  cardSubtitle: {
    fontSize: 11,
    color: "#8192AA",
    marginTop: 4,
  },

  /* FORM */

  formGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
  },

  field: {
    width: "47%",
  },

  fieldLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#526B8C",
    marginBottom: 7,
  },

  fieldValue: {
    minHeight: 42,
    backgroundColor: "#F7F9FA",
    borderRadius: 9,
    paddingHorizontal: 13,
    paddingVertical: 12,
    fontSize: 12,
    color: "#17345F",
  },

  textInput: {
    minHeight: 42,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D7E3E9",
    borderRadius: 9,
    paddingHorizontal: 13,
    fontSize: 12,
    color: "#17345F",
    outlineStyle: "none",
  },

  /* BIO */

  bioText: {
    fontSize: 12,
    color: "#607794",
    lineHeight: 20,
  },

  bioInput: {
    minHeight: 120,
    borderWidth: 1,
    borderColor: "#D7E3E9",
    borderRadius: 10,
    padding: 13,
    fontSize: 12,
    color: "#17345F",
    lineHeight: 19,
    outlineStyle: "none",
  },

  /* TAGS */

  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },

  tag: {
    backgroundColor: "#EAF9F8",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 9,
  },

  tagText: {
    fontSize: 10,
    color: "#328E8A",
    fontWeight: "600",
  },

  qualificationText: {
    fontSize: 12,
    color: "#607794",
  },

  /* ACTIONS */

  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    marginBottom: 20,
  },

  cancelButton: {
    height: 45,
    paddingHorizontal: 20,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D9E3E8",
    justifyContent: "center",
    alignItems: "center",
  },

  cancelText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#607794",
  },

  saveButton: {
    height: 45,
    paddingHorizontal: 20,
    borderRadius: 10,
    backgroundColor: "#42C4BE",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  saveText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  savedMessage: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginBottom: 25,
  },

  savedText: {
    fontSize: 11,
    color: "#35A86C",
    fontWeight: "600",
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