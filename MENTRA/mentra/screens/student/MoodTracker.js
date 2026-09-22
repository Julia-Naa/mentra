import React, { useState, useEffect, useMemo } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPost } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useUnreadCount } from "../../hooks/useUnreadCount";

const moods = [
  {
    id: "very-sad",
    emoji: "😢",
    label: "Very Sad",
    value: 1,
  },
  {
    id: "sad",
    emoji: "😔",
    label: "Sad",
    value: 2,
  },
  {
    id: "okay",
    emoji: "😐",
    label: "Okay",
    value: 3,
  },
  {
    id: "good",
    emoji: "🙂",
    label: "Good",
    value: 4,
  },
  {
    id: "great",
    emoji: "😄",
    label: "Great",
    value: 5,
  },
];

// Maps this screen's mood ids to the backend's schema enum, and back.
const UI_TO_SERVER_MOOD = { "very-sad": "bad", sad: "low", okay: "okay", good: "good", great: "great" };
const SERVER_TO_UI_MOOD = { bad: "very-sad", low: "sad", okay: "okay", good: "good", great: "great" };
const SERVER_MOOD_EMOJI = { bad: "😢", low: "😔", okay: "😐", good: "🙂", great: "😄" };
const SERVER_MOOD_LABEL = { bad: "Sad", low: "Low", okay: "Okay", good: "Good", great: "Great" };

export default function MoodTracker({
  onDashboard,
  onTherapists,
  onAppointments,
  onMessages,
  onResources,
  onProfile,
  onSettings,
  onLogout,
  onNotifications,
}) {
  const { width } = useWindowDimensions();

  const isMobile = width < 900;
  const { user } = useAuth();
  const unreadCount = useUnreadCount();

  const [selectedMood, setSelectedMood] = useState(null);
  const [reflection, setReflection] = useState("");
  const [saved, setSaved] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [history, setHistory] = useState({ entries: [], average: null, streak: 0 });

  const loadHistory = () => {
    apiGet("/moods/history?days=7").then(setHistory).catch(() => {});
  };

  useEffect(() => {
    apiGet("/moods/today").then(({ mood }) => {
      if (mood) {
        setSelectedMood(SERVER_TO_UI_MOOD[mood.mood]);
        setReflection(mood.note || "");
      }
    });
    loadHistory();
  }, []);

  const weekData = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const entry = history.entries.find((e) => new Date(e.createdAt).toDateString() === date.toDateString());
      days.push({
        day: date.toLocaleDateString(undefined, { weekday: "short" }),
        mood: entry ? SERVER_MOOD_EMOJI[entry.mood] : "➖",
        value: entry ? moods.find((m) => UI_TO_SERVER_MOOD[m.id] === entry.mood)?.value || 0 : 0,
      });
    }
    return days;
  }, [history]);

  const averageLabel = history.average
    ? SERVER_MOOD_LABEL[Object.keys(SERVER_MOOD_EMOJI)[Math.round(history.average) - 1]] || "—"
    : "—";

  const trend = useMemo(() => {
    if (history.entries.length < 2) return "Getting started";
    const values = history.entries.map((e) => moods.find((m) => UI_TO_SERVER_MOOD[m.id] === e.mood)?.value || 3);
    const mostRecent = values[0];
    const oldest = values[values.length - 1];
    if (mostRecent > oldest) return "Improving";
    if (mostRecent < oldest) return "Declining";
    return "Steady";
  }, [history]);

  const saveMood = async () => {
    if (!selectedMood || submitting) {
      return;
    }

    setSubmitting(true);
    try {
      await apiPost("/moods", { mood: UI_TO_SERVER_MOOD[selectedMood], note: reflection || undefined });
      loadHistory();
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
      }, 3000);
    } finally {
      setSubmitting(false);
    }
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

          {/* INTRO */}
          <View style={styles.introSection}>
            <Text style={styles.pageTitle}>
              Mood Tracker
            </Text>

            <Text style={styles.pageSubtitle}>
              Take a moment to check in with yourself and
              understand how you've been feeling.
            </Text>
          </View>

          {/* TODAY'S MOOD */}
          <View style={styles.moodCard}>

            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>
                  How are you feeling today?
                </Text>

                <Text style={styles.cardSubtitle}>
                  Choose the mood that best describes how
                  you're feeling right now.
                </Text>
              </View>

              <View style={styles.calendarIcon}>
                <Ionicons
                  name="calendar-outline"
                  size={23}
                  color="#42C4BE"
                />
              </View>
            </View>

            {/* MOODS */}
            <View
              style={[
                styles.moodsContainer,
                isMobile && styles.moodsContainerMobile,
              ]}
            >
              {moods.map((mood) => {
                const isSelected =
                  selectedMood === mood.id;

                return (
                  <TouchableOpacity
                    key={mood.id}
                    style={[
                      styles.moodOption,
                      isSelected &&
                        styles.moodOptionSelected,
                    ]}
                    onPress={() => {
                      setSelectedMood(mood.id);
                      setSaved(false);
                    }}
                  >
                    <Text style={styles.moodEmoji}>
                      {mood.emoji}
                    </Text>

                    <Text
                      style={[
                        styles.moodLabel,
                        isSelected &&
                          styles.moodLabelSelected,
                      ]}
                    >
                      {mood.label}
                    </Text>

                    {isSelected && (
                      <View style={styles.checkCircle}>
                        <Ionicons
                          name="checkmark"
                          size={12}
                          color="#FFFFFF"
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* REFLECTION */}
            <View style={styles.reflectionContainer}>

              <Text style={styles.reflectionLabel}>
                Want to say a little more?
              </Text>

              <TextInput
                value={reflection}
                onChangeText={setReflection}
                placeholder="Write a short reflection about how you're feeling..."
                placeholderTextColor="#91A0B7"
                multiline
                style={styles.reflectionInput}
              />

              <View style={styles.saveRow}>

                {saved && (
                  <View style={styles.savedMessage}>
                    <Ionicons
                      name="checkmark-circle"
                      size={19}
                      color="#35B879"
                    />

                    <Text style={styles.savedText}>
                      Mood saved successfully
                    </Text>
                  </View>
                )}

                <TouchableOpacity
                  style={[
                    styles.saveButton,
                    (!selectedMood || submitting) &&
                      styles.saveButtonDisabled,
                  ]}
                  onPress={saveMood}
                  disabled={!selectedMood || submitting}
                >
                  <Ionicons
                    name="checkmark-outline"
                    size={18}
                    color="#FFFFFF"
                  />

                  <Text style={styles.saveButtonText}>
                    Save Mood
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

          </View>

          {/* WEEKLY OVERVIEW */}
          <View style={styles.overviewCard}>

            <View style={styles.overviewHeader}>
              <View>
                <Text style={styles.cardTitle}>
                  Your Weekly Mood
                </Text>

                <Text style={styles.cardSubtitle}>
                  Here's a look at how you've been feeling
                  this week.
                </Text>
              </View>

              <TouchableOpacity style={styles.weekButton}>
                <Text style={styles.weekButtonText}>
                  This Week
                </Text>

                <Ionicons
                  name="chevron-down"
                  size={15}
                  color="#526B8C"
                />
              </TouchableOpacity>
            </View>

            {/* WEEK */}
            <View
              style={[
                styles.weekContainer,
                isMobile && styles.weekContainerMobile,
              ]}
            >
              {weekData.map((item) => {

                const barHeight = item.value * 22;

                return (
                  <View
                    key={item.day}
                    style={styles.dayColumn}
                  >
                    <Text style={styles.dayMood}>
                      {item.mood}
                    </Text>

                    <View style={styles.barArea}>

                      <View
                        style={[
                          styles.moodBar,
                          {
                            height: barHeight,
                          },
                        ]}
                      />

                    </View>

                    <Text style={styles.dayText}>
                      {item.day}
                    </Text>
                  </View>
                );
              })}
            </View>

            {/* SUMMARY */}
            <View style={styles.summaryRow}>

              <View style={styles.summaryItem}>
                <View
                  style={[
                    styles.summaryIcon,
                    {
                      backgroundColor: "#EAF9F7",
                    },
                  ]}
                >
                  <Ionicons
                    name="happy-outline"
                    size={23}
                    color="#42C4BE"
                  />
                </View>

                <View>
                  <Text style={styles.summaryLabel}>
                    Average Mood
                  </Text>

                  <Text style={styles.summaryValue}>
                    {averageLabel}
                  </Text>
                </View>
              </View>

              <View style={styles.summaryItem}>
                <View
                  style={[
                    styles.summaryIcon,
                    {
                      backgroundColor: "#FFF5E8",
                    },
                  ]}
                >
                  <Ionicons
                    name="flame-outline"
                    size={23}
                    color="#F3A640"
                  />
                </View>

                <View>
                  <Text style={styles.summaryLabel}>
                    Tracking Streak
                  </Text>

                  <Text style={styles.summaryValue}>
                    {history.streak} day{history.streak === 1 ? "" : "s"}
                  </Text>
                </View>
              </View>

              <View style={styles.summaryItem}>
                <View
                  style={[
                    styles.summaryIcon,
                    {
                      backgroundColor: "#EEF0FF",
                    },
                  ]}
                >
                  <Ionicons
                    name="trending-up-outline"
                    size={23}
                    color="#7167D9"
                  />
                </View>

                <View>
                  <Text style={styles.summaryLabel}>
                    Mood Trend
                  </Text>

                  <Text style={styles.summaryValue}>
                    {trend}
                  </Text>
                </View>
              </View>

            </View>
          </View>

          {/* REFLECTION TIP */}
          <View style={styles.tipCard}>

            <View style={styles.tipIcon}>
              <Ionicons
                name="bulb-outline"
                size={26}
                color="#42C4BE"
              />
            </View>

            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>
                A little reminder
              </Text>

              <Text style={styles.tipText}>
                It's okay not to feel okay every day.
                Tracking your mood can help you notice
                patterns and understand what affects your
                wellbeing.
              </Text>
            </View>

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


  logoContainer: {
    alignItems: "flex-start",
    marginBottom: 25,
    paddingLeft: 10,
  },

  logo: {
    width: 150,
    height: 70,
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

  introSection: {
    marginBottom: 25,
  },

  pageTitle: {
    fontSize: 30,
    fontWeight: "700",
    color: "#17345F",
  },

  pageSubtitle: {
    fontSize: 15,
    lineHeight: 23,
    color: "#70819D",
    marginTop: 8,
    maxWidth: 650,
  },

  /* MOOD CARD */

  moodCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 20,
    padding: 28,
    marginBottom: 25,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  cardTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: "#17345F",
  },

  cardSubtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: "#70819D",
    marginTop: 6,
  },

  calendarIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#EAF9F7",
    justifyContent: "center",
    alignItems: "center",
  },

  /* MOODS */

  moodsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
    gap: 14,
  },

  moodsContainerMobile: {
    flexDirection: "column",
  },

  moodOption: {
    flex: 1,
    minHeight: 120,
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 17,
    backgroundColor: "#FAFCFD",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  moodOptionSelected: {
    borderColor: "#42C4BE",
    backgroundColor: "#EAF9F7",
    borderWidth: 2,
  },

  moodEmoji: {
    fontSize: 40,
  },

  moodLabel: {
    fontSize: 13,
    color: "#607794",
    marginTop: 9,
    fontWeight: "500",
  },

  moodLabelSelected: {
    color: "#17345F",
    fontWeight: "700",
  },

  checkCircle: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#42C4BE",
    justifyContent: "center",
    alignItems: "center",
  },

  /* REFLECTION */

  reflectionContainer: {
    marginTop: 30,
  },

  reflectionLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#17345F",
    marginBottom: 9,
  },

  reflectionInput: {
    minHeight: 105,
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 14,
    backgroundColor: "#FAFCFD",
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 14,
    color: "#17345F",
    textAlignVertical: "top",
    outlineStyle: "none",
  },

  saveRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 15,
    gap: 15,
    flexWrap: "wrap",
  },

  savedMessage: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  savedText: {
    color: "#35B879",
    fontSize: 13,
    fontWeight: "600",
  },

  saveButton: {
    backgroundColor: "#42C4BE",
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  saveButtonDisabled: {
    opacity: 0.5,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  /* WEEKLY */

  overviewCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 20,
    padding: 28,
    marginBottom: 25,
  },

  overviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  weekButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 10,
  },

  weekButtonText: {
    color: "#526B8C",
    fontSize: 13,
  },

  weekContainer: {
    height: 230,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
    marginTop: 25,
    borderBottomWidth: 1,
    borderBottomColor: "#E7EEF3",
  },

  weekContainerMobile: {
    minWidth: 550,
  },

  dayColumn: {
    height: "100%",
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
  },

  dayMood: {
    fontSize: 22,
    marginBottom: 8,
  },

  barArea: {
    height: 130,
    justifyContent: "flex-end",
  },

  moodBar: {
    width: 28,
    borderRadius: 14,
    backgroundColor: "#42C4BE",
    minHeight: 15,
  },

  dayText: {
    fontSize: 12,
    color: "#8192AA",
    marginTop: 10,
    marginBottom: 10,
  },

  /* SUMMARY */

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
    gap: 15,
  },

  summaryItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  summaryLabel: {
    fontSize: 12,
    color: "#8192AA",
  },

  summaryValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#17345F",
    marginTop: 3,
  },

  /* TIP */

  tipCard: {
    backgroundColor: "#EAF9F7",
    borderRadius: 18,
    padding: 22,
    flexDirection: "row",
    alignItems: "flex-start",
  },

  tipIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  tipContent: {
    flex: 1,
  },

  tipTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#17345F",
  },

  tipText: {
    fontSize: 13,
    lineHeight: 21,
    color: "#607794",
    marginTop: 5,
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