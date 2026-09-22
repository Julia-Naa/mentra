import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  TextInput,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPut, apiPatch } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useUnreadCount } from "../../hooks/useUnreadCount";

export default function CounsellorAvailability({
  onDashboard,
  onAppointments,
  onStudents,
  onMessages,
  onProfile,
  onSettings,
  onLogout,
  onNotifications,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;
  const { user } = useAuth();
  const unreadCount = useUnreadCount();

  const [schedule, setSchedule] = useState([]);
  const [duration, setDuration] = useState("50");
  const [buffer, setBuffer] = useState("10");
  const [accepting, setAccepting] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    apiGet("/availability/rules").then(({ schedule, sessionDurationMinutes, bufferMinutes, acceptingAppointments }) => {
      setSchedule(schedule);
      setDuration(String(sessionDurationMinutes));
      setBuffer(String(bufferMinutes));
      setAccepting(acceptingAppointments);
    });
  }, []);

  const toggleDay = (dayOfWeek) => {
    setSchedule((current) =>
      current.map((item) =>
        item.dayOfWeek === dayOfWeek
          ? {
              ...item,
              enabled: !item.enabled,
            }
          : item
      )
    );

    setSaved(false);
  };

  const updateTime = (dayOfWeek, field, value) => {
    setSchedule((current) =>
      current.map((item) =>
        item.dayOfWeek === dayOfWeek
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );

    setSaved(false);
  };

  const toggleAccepting = async () => {
    const next = !accepting;
    setAccepting(next);
    await apiPatch("/availability/accepting", { acceptingAppointments: next });
  };

  const saveAvailability = async () => {
    await apiPut("/availability/rules", {
      schedule,
      sessionDurationMinutes: Number(duration) || 50,
      bufferMinutes: Number(buffer) || 0,
    });

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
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
              active
            />

            <SidebarItem
              icon="person-outline"
              title="Profile"
              onPress={onProfile}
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
            <TouchableOpacity
              onPress={onDashboard}
            >
              <Ionicons
                name="arrow-back-outline"
                size={25}
                color="#17345F"
              />
            </TouchableOpacity>

            <Text style={styles.mobileTitle}>
              Availability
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
              Availability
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
          {/* PAGE HEADER */}

          <View style={styles.pageHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.pageTitle}>
                Your Availability
              </Text>

              <Text style={styles.pageSubtitle}>
                Set the days and times when students can book appointments with you.
              </Text>
            </View>

            <TouchableOpacity style={styles.availabilityStatus} onPress={toggleAccepting}>
              <View style={[styles.statusDot, !accepting && styles.statusDotOff]} />

              <Text style={[styles.statusText, !accepting && styles.statusTextOff]}>
                {accepting ? "Accepting bookings" : "Not accepting bookings"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* WEEKLY SCHEDULE */}

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>
                  Weekly Schedule
                </Text>

                <Text style={styles.cardSubtitle}>
                  Students can only book appointments during these hours.
                </Text>
              </View>

              <Ionicons
                name="calendar-outline"
                size={24}
                color="#42C4BE"
              />
            </View>

            <View style={styles.scheduleList}>
              {schedule.map((item) => (
                <View
                  key={item.dayOfWeek}
                  style={[
                    styles.dayRow,
                    !item.enabled &&
                      styles.disabledDayRow,
                  ]}
                >
                  <View style={styles.dayInfo}>
                    <Switch
                      value={item.enabled}
                      onValueChange={() =>
                        toggleDay(item.dayOfWeek)
                      }
                      trackColor={{
                        false: "#D9E2E8",
                        true: "#A9E5E1",
                      }}
                      thumbColor={
                        item.enabled
                          ? "#42C4BE"
                          : "#FFFFFF"
                      }
                    />

                    <Text
                      style={[
                        styles.dayName,
                        !item.enabled &&
                          styles.disabledText,
                      ]}
                    >
                      {item.day}
                    </Text>
                  </View>

                  {item.enabled ? (
                    <View style={styles.timeContainer}>
                      <View style={styles.timeInput}>
                        <Ionicons
                          name="time-outline"
                          size={16}
                          color="#8192AA"
                        />

                        <TextInput
                          value={item.start}
                          onChangeText={(value) =>
                            updateTime(
                              item.dayOfWeek,
                              "start",
                              value
                            )
                          }
                          style={styles.timeText}
                        />
                      </View>

                      <Text style={styles.toText}>
                        to
                      </Text>

                      <View style={styles.timeInput}>
                        <Ionicons
                          name="time-outline"
                          size={16}
                          color="#8192AA"
                        />

                        <TextInput
                          value={item.end}
                          onChangeText={(value) =>
                            updateTime(
                              item.dayOfWeek,
                              "end",
                              value
                            )
                          }
                          style={styles.timeText}
                        />
                      </View>
                    </View>
                  ) : (
                    <Text style={styles.unavailableText}>
                      Unavailable
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </View>

          {/* APPOINTMENT SETTINGS */}

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>
                  Appointment Settings
                </Text>

                <Text style={styles.cardSubtitle}>
                  Control how appointments are scheduled.
                </Text>
              </View>

              <Ionicons
                name="options-outline"
                size={24}
                color="#42C4BE"
              />
            </View>

            <View style={styles.settingsGrid}>
              <View style={styles.settingItem}>
                <Text style={styles.settingTitle}>
                  Session Duration
                </Text>

                <Text style={styles.settingDescription}>
                  How long each counselling session lasts.
                </Text>

                <View style={styles.numberInput}>
                  <TextInput
                    value={duration}
                    onChangeText={(value) => {
                      setDuration(value);
                      setSaved(false);
                    }}
                    keyboardType="numeric"
                    style={styles.numberText}
                  />

                  <Text style={styles.unitText}>
                    minutes
                  </Text>
                </View>
              </View>

              <View style={styles.settingItem}>
                <Text style={styles.settingTitle}>
                  Break Between Sessions
                </Text>

                <Text style={styles.settingDescription}>
                  Time between appointments for a short break.
                </Text>

                <View style={styles.numberInput}>
                  <TextInput
                    value={buffer}
                    onChangeText={(value) => {
                      setBuffer(value);
                      setSaved(false);
                    }}
                    keyboardType="numeric"
                    style={styles.numberText}
                  />

                  <Text style={styles.unitText}>
                    minutes
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* BOOKING NOTICE */}

          <View style={styles.notice}>
            <View style={styles.noticeIcon}>
              <Ionicons
                name="information-circle-outline"
                size={22}
                color="#42C4BE"
              />
            </View>

            <View style={styles.noticeTextContainer}>
              <Text style={styles.noticeTitle}>
                How availability works
              </Text>

              <Text style={styles.noticeText}>
                Students will only see available appointment
                times that fall within your schedule. Updating
                your availability will affect future bookings.
              </Text>
            </View>
          </View>

          {/* SAVE */}

          <View style={styles.saveContainer}>
            {saved && (
              <View style={styles.savedMessage}>
                <Ionicons
                  name="checkmark-circle"
                  size={18}
                  color="#35A86C"
                />

                <Text style={styles.savedText}>
                  Availability saved successfully
                </Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.saveButton}
              onPress={saveAvailability}
            >
              <Ionicons
                name="checkmark-outline"
                size={19}
                color="#FFFFFF"
              />

              <Text style={styles.saveButtonText}>
                Save Availability
              </Text>
            </TouchableOpacity>
          </View>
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

  /* CONTENT */

  content: {
    padding: 35,
    paddingBottom: 60,
  },

  mobileContent: {
    paddingTop: 90,
    paddingHorizontal: 18,
  },

  pageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
    gap: 20,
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
    maxWidth: 650,
    lineHeight: 20,
  },

  availabilityStatus: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EAF8F0",
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 10,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#35A86C",
    marginRight: 7,
  },

  statusText: {
    fontSize: 11,
    color: "#35A86C",
    fontWeight: "700",
  },

  statusDotOff: {
    backgroundColor: "#9AA8B9",
  },

  statusTextOff: {
    color: "#70819D",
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

  /* CARD */

  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 19,
    padding: 25,
    marginBottom: 20,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 22,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#17345F",
  },

  cardSubtitle: {
    fontSize: 12,
    color: "#8192AA",
    marginTop: 5,
  },

  /* SCHEDULE */

  scheduleList: {
    borderTopWidth: 1,
    borderTopColor: "#EDF2F5",
  },

  dayRow: {
    minHeight: 66,
    borderBottomWidth: 1,
    borderBottomColor: "#EDF2F5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 9,
  },

  disabledDayRow: {
    opacity: 0.6,
  },

  dayInfo: {
    flexDirection: "row",
    alignItems: "center",
    width: 180,
  },

  dayName: {
    fontSize: 13,
    color: "#17345F",
    fontWeight: "600",
    marginLeft: 12,
  },

  disabledText: {
    color: "#9AA8B9",
  },

  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  timeInput: {
    height: 39,
    width: 145,
    backgroundColor: "#F6F9FA",
    borderWidth: 1,
    borderColor: "#E1E9ED",
    borderRadius: 9,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },

  timeText: {
    flex: 1,
    marginLeft: 7,
    fontSize: 11,
    color: "#526B8C",
    outlineStyle: "none",
  },

  toText: {
    fontSize: 11,
    color: "#9AA8B9",
  },

  unavailableText: {
    fontSize: 11,
    color: "#A2AFBC",
    marginRight: 30,
  },

  /* SETTINGS */

  settingsGrid: {
    flexDirection: "row",
    gap: 20,
  },

  settingItem: {
    flex: 1,
    backgroundColor: "#F8FAFB",
    borderRadius: 13,
    padding: 18,
  },

  settingTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#17345F",
  },

  settingDescription: {
    fontSize: 10,
    lineHeight: 16,
    color: "#8192AA",
    marginTop: 5,
    marginBottom: 15,
  },

  numberInput: {
    width: 145,
    height: 40,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDE7EC",
    borderRadius: 9,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },

  numberText: {
    width: 45,
    fontSize: 13,
    color: "#17345F",
    fontWeight: "600",
    outlineStyle: "none",
  },

  unitText: {
    fontSize: 10,
    color: "#8192AA",
  },

  /* NOTICE */

  notice: {
    backgroundColor: "#EAF9F7",
    borderRadius: 15,
    padding: 18,
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 22,
  },

  noticeIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  noticeTextContainer: {
    flex: 1,
    marginLeft: 12,
  },

  noticeTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#17345F",
  },

  noticeText: {
    fontSize: 10,
    lineHeight: 16,
    color: "#607794",
    marginTop: 4,
  },

  /* SAVE */

  saveContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 15,
  },

  savedMessage: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  savedText: {
    fontSize: 11,
    color: "#35A86C",
    fontWeight: "600",
  },

  saveButton: {
    height: 45,
    backgroundColor: "#42C4BE",
    borderRadius: 11,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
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