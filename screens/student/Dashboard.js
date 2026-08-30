import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPost } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useUnreadCount } from "../../hooks/useUnreadCount";
import { useUnreadMessageCount } from "../../hooks/useUnreadMessageCount";

const QUICK_MOODS = [
  { value: "great", emoji: "😄", label: "Great" },
  { value: "good", emoji: "🙂", label: "Good" },
  { value: "okay", emoji: "😐", label: "Okay" },
  { value: "low", emoji: "😔", label: "Not Good" },
  { value: "bad", emoji: "😢", label: "Terrible" },
];

// Deliberately no phone number here. A crisis-support feature that dials a
// fabricated/unverified number is worse than one that doesn't dial at all —
// it can look and behave exactly like a wrong, working number. Route to a
// counsellor or the (real, backend-driven) Resources list instead. Add a
// verified university counselling-centre or national helpline number here
// once you have one to confirm.

export default function DashboardScreen({
  onLogout,
  onTherapists,
  onSearchTherapists,
  onAppointments,
  onMessages,
  onResources,
  onProfile,
  onViewProfile,
  onMoodTracker,
  onSettings,
  onNotifications,
}) {
  const { user } = useAuth();
  const unreadNotifications = useUnreadCount();
  const unreadMessages = useUnreadMessageCount();
  const [therapists, setTherapists] = useState([]);
  const [resources, setResources] = useState([]);
  const [upcomingAppointment, setUpcomingAppointment] = useState(null);
  const [todayMood, setTodayMood] = useState(null);
  const [supportVisible, setSupportVisible] = useState(false);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    apiGet("/therapists").then(({ therapists }) => setTherapists(therapists.slice(0, 3))).catch(() => {});
    apiGet("/resources").then(({ resources }) => setResources(resources.slice(0, 3))).catch(() => {});
    apiGet("/appointments?when=upcoming").then(({ appointments }) => {
      const next = appointments.find((a) => a.status === "pending" || a.status === "confirmed");
      setUpcomingAppointment(next || null);
    }).catch(() => {});
    apiGet("/moods/today").then(({ mood }) => setTodayMood(mood?.mood || null)).catch(() => {});
  }, []);

  const logQuickMood = async (value) => {
    setTodayMood(value);
    await apiPost("/moods", { mood: value });
  };

  const quickActions = [
    {
      icon: "person-add-outline",
      title: "Find a Therapist",
      description: "Connect with qualified professionals",
      color: "#4CC9C0",
      onPress: onTherapists,
    },
    {
      icon: "calendar-outline",
      title: "Book Appointment",
      description: "Schedule a session that suits you",
      color: "#5B6EF5",
      onPress: onAppointments,
    },
    {
      icon: "chatbubble-ellipses-outline",
      title: "Chat Now",
      description: "Message your therapist",
      color: "#7565E8",
      onPress: onMessages,
    },
    {
      icon: "book-outline",
      title: "Browse Resources",
      description: "Explore helpful articles and videos",
      color: "#4285F4",
      onPress: onResources,
    },
  ];

  return (
    <View style={styles.page}>

      {/* SIDEBAR */}

      <View style={styles.sidebar}>

        <ScrollView
    showsVerticalScrollIndicator={false}
    contentContainerStyle={styles.sidebarContent}
  >


        <Image
          source={require("../../assets/images/mentra-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.menu}>

          <TouchableOpacity style={[styles.menuItem, styles.activeMenu]}>
            <Ionicons
              name="home-outline"
              size={23}
              color="#4CC9C0"
            />

            <Text style={styles.activeMenuText}>
              Dashboard
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={onTherapists}
          >
            <Ionicons
              name="people-outline"
              size={23}
              color="#7183A7"
            />

            <Text style={styles.menuText}>
              Counsellors
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={onAppointments}
          >
            <Ionicons
              name="calendar-outline"
              size={23}
              color="#7183A7"
            />

            <Text style={styles.menuText}>
              Appointments
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={onMessages}
          >
            <Ionicons
              name="chatbubble-outline"
              size={23}
              color="#7183A7"
            />

            <Text style={styles.menuText}>
              Messages
            </Text>

            {unreadMessages > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.badgeText}>{unreadMessages}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={onResources}
          >
            <Ionicons
              name="book-outline"
              size={23}
              color="#7183A7"
            />

            <Text style={styles.menuText}>
              Resources
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
           style={styles.menuItem}
           onPress={onMoodTracker}
           >
            <Ionicons
              name="happy-outline"
              size={23}
              color="#7183A7"
            />

            <Text style={styles.menuText}>
              Mood Tracker
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={onProfile}
          >
            <Ionicons
              name="person-outline"
              size={23}
              color="#7183A7"
            />

            <Text style={styles.menuText}>
              Profile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={onSettings}
            >
            <Ionicons
              name="settings-outline"
              size={23}
              color="#7183A7"
            />

            <Text style={styles.menuText}>
              Settings
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Ionicons
              name="help-circle-outline"
              size={23}
              color="#7183A7"
            />

            <Text style={styles.menuText}>
              Help & Support
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={onLogout}
          >
            <Ionicons
              name="log-out-outline"
              size={23}
              color="#E45B5B"
            />

            <Text style={styles.logoutText}>
              Logout
            </Text>
          </TouchableOpacity>

        </View>

        {/* Help Card */}

        <View style={styles.helpCard}>

          <Ionicons
            name="heart-circle-outline"
            size={70}
            color="#4CC9C0"
          />

          <Text style={styles.helpTitle}>
            You are not alone.
          </Text>

          <Text style={styles.helpText}>
            We are here to support you every step of the way.
          </Text>

          <TouchableOpacity style={styles.helpButton} onPress={() => setSupportVisible(true)}>
            <Text style={styles.helpButtonText}>
              Need Help Now?
            </Text>
          </TouchableOpacity>

        </View>

        </ScrollView>

      </View>

      <Modal visible={supportVisible} transparent animationType="fade" onRequestClose={() => setSupportVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Ionicons name="heart-circle" size={50} color="#4CC9C0" />
            <Text style={styles.modalTitle}>You are not alone</Text>
            <Text style={styles.modalText}>
              If you are in crisis or need to talk to someone right now, please reach out to
              your campus counselling centre, campus security, or a trusted person nearby.
            </Text>
            <TouchableOpacity
              style={styles.modalCallButton}
              onPress={() => {
                setSupportVisible(false);
                onMessages();
              }}
            >
              <Ionicons name="chatbubble" size={18} color="#FFFFFF" />
              <Text style={styles.modalCallText}>Message a Counsellor</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalSecondaryButton}
              onPress={() => {
                setSupportVisible(false);
                onResources();
              }}
            >
              <Text style={styles.modalSecondaryText}>Browse Support Resources</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalCloseButton} onPress={() => setSupportVisible(false)}>
              <Text style={styles.modalCloseText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>


      {/* MAIN AREA */}

      <View style={styles.mainArea}>

        {/* Top Bar */}

        <View style={styles.topBar}>

          <View style={styles.searchContainer}>

            <Ionicons
              name="search-outline"
              size={22}
              color="#8795B2"
            />

            <TextInput
              value={searchText}
              onChangeText={setSearchText}
              onSubmitEditing={() => searchText.trim() && onSearchTherapists(searchText.trim())}
              placeholder="Search for therapists, resources..."
              placeholderTextColor="#8795B2"
              style={styles.searchInput}
              returnKeyType="search"
            />

          </View>

          <View style={styles.profileArea}>

            <TouchableOpacity style={styles.notification}
            onPress={onNotifications}>
              <Ionicons
                name="notifications-outline"
                size={27}
                color="#7183A7"
              />

              {unreadNotifications > 0 && (
                <View style={styles.notificationTop}>
                  <Text style={styles.notificationText}>
                    {unreadNotifications}
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={27}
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
              name="chevron-down-outline"
              size={18}
              color="#7183A7"
            />

          </View>

        </View>


        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >

          {/*WELCOME*/}

          <View style={styles.welcomeCard}>

            <View style={styles.welcomeText}>

              <Text style={styles.welcomeTitle}>
                Welcome back,{" "}
                <Text style={styles.welcomeName}>
                  {user?.name?.split(" ")[0]}!
                </Text>{" "}
                👋
              </Text>

              <Text style={styles.welcomeDescription}>
                How are you feeling today? Remember, taking care of
                your mental health is a sign of strength.
              </Text>

            </View>

            <View style={styles.welcomeIllustration}>
              <Ionicons
                name="person-outline"
                size={95}
                color="#4CC9C0"
              />

              <Ionicons
                name="leaf-outline"
                size={55}
                color="#9DE5DD"
                style={styles.leafIcon}
              />
            </View>

          </View>


          {/* UPCOMING APPOINTMENT + DAILY CHECK-IN */}

          <View style={styles.widgetsRow}>

            <View style={styles.upcomingCard}>
              <Text style={styles.widgetTitle}>Upcoming Appointment</Text>

              {upcomingAppointment ? (
                <>
                  <View style={styles.upcomingBody}>
                    <View style={styles.upcomingAvatar}>
                      <Ionicons name="person" size={26} color="#FFFFFF" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.upcomingName}>{upcomingAppointment.therapist.name}</Text>
                      <Text style={styles.upcomingMeta}>
                        {new Date(upcomingAppointment.startTime).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}
                        {"  •  "}
                        {new Date(upcomingAppointment.startTime).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}
                      </Text>
                    </View>
                    <View style={[styles.statusPill, upcomingAppointment.status === "pending" && styles.statusPillPending]}>
                      <Text style={[styles.statusPillText, upcomingAppointment.status === "pending" && styles.statusPillTextPending]}>
                        {upcomingAppointment.status === "pending" ? "Pending" : "Confirmed"}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.widgetButton} onPress={onAppointments}>
                    <Text style={styles.widgetButtonText}>View Appointment Details</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <Text style={styles.upcomingEmpty}>No upcoming sessions booked yet.</Text>
                  <TouchableOpacity style={styles.widgetButton} onPress={onTherapists}>
                    <Text style={styles.widgetButtonText}>Book a Session</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>

            <View style={styles.checkinCard}>
              <Text style={styles.widgetTitle}>Daily Check-in</Text>
              <Text style={styles.checkinSubtitle}>How are you feeling today?</Text>

              <View style={styles.checkinMoods}>
                {QUICK_MOODS.map((m) => (
                  <TouchableOpacity
                    key={m.value}
                    style={styles.checkinMoodOption}
                    onPress={() => logQuickMood(m.value)}
                  >
                    <View style={[styles.checkinMoodCircle, todayMood === m.value && styles.checkinMoodCircleSelected]}>
                      <Text style={styles.checkinMoodEmoji}>{m.emoji}</Text>
                    </View>
                    <Text style={styles.checkinMoodLabel}>{m.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.checkinFooter}>
                {todayMood ? "Thanks for checking in today." : "Your mood helps us personalize your experience."}
              </Text>
            </View>

          </View>


          {/* QUICK ACTIONS */}

          <View style={styles.sectionHeader}>

            <Text style={styles.sectionTitle}>
              Quick Actions
            </Text>

          </View>

          <View style={styles.quickActions}>

            {quickActions.map((action, index) => (

              <TouchableOpacity
                key={index}
                style={styles.actionCard}
                onPress={action.onPress}
              >

                <View
                  style={[
                    styles.actionIcon,
                    {
                      backgroundColor:
                        action.color + "18",
                    },
                  ]}
                >

                  <Ionicons
                    name={action.icon}
                    size={29}
                    color={action.color}
                  />

                </View>

                <Text style={styles.actionTitle}>
                  {action.title}
                </Text>

                <Text style={styles.actionDescription}>
                  {action.description}
                </Text>

                <Ionicons
                  name="arrow-forward-outline"
                  size={20}
                  color={action.color}
                />

              </TouchableOpacity>

            ))}

          </View>


          {/* THERAPISTS */}

          <View style={styles.sectionHeader}>

            <Text style={styles.sectionTitle}>
              Recommended Therapists
            </Text>

            <TouchableOpacity onPress={onTherapists}>
              <Text style={styles.viewAll}>
                View all
              </Text>
            </TouchableOpacity>

          </View>

          <View style={styles.therapistsRow}>

            {therapists.map((therapist) => (

              <View
                key={therapist.id}
                style={styles.therapistCard}
              >

                <View style={styles.therapistAvatar}>
                  <Ionicons
                    name="person"
                    size={42}
                    color="#FFFFFF"
                  />
                </View>

                <View style={styles.therapistInfo}>

                  <Text style={styles.therapistName}>
                    {therapist.name}
                  </Text>

                  <Text style={styles.profession}>
                    {therapist.title}
                  </Text>

                  <View style={styles.ratingRow}>
                    <Ionicons name="star" size={13} color="#F5B82E" />
                    {therapist.reviewCount > 0 ? (
                      <>
                        <Text style={styles.rating}>{therapist.rating}</Text>
                        <Text style={styles.reviews}>({therapist.reviewCount})</Text>
                      </>
                    ) : (
                      <Text style={styles.reviews}>No reviews yet</Text>
                    )}
                  </View>

                  <View style={styles.specialtyTag}>
                    <Text style={styles.specialtyText}>
                      {therapist.specializations.join(" • ")}
                    </Text>
                  </View>

                </View>

                <TouchableOpacity
                  style={styles.profileButton}
                  onPress={() => onViewProfile(therapist)}
                >
                  <Text style={styles.profileButtonText}>
                    View Profile
                  </Text>
                </TouchableOpacity>

              </View>

            ))}

          </View>


          {/* ================= RESOURCES ================= */}

          <View style={styles.sectionHeader}>

            <Text style={styles.sectionTitle}>
              Recent Resources
            </Text>

            <TouchableOpacity onPress={onResources}>
              <Text style={styles.viewAll}>
                View all
              </Text>
            </TouchableOpacity>

          </View>

          <View style={styles.resourcesRow}>

            {resources.map((resource) => (

              <TouchableOpacity
                key={resource.id}
                style={styles.resourceCard}
                onPress={onResources}
              >

                <View style={styles.resourceTag}>
                  <Text style={styles.resourceTagText}>
                    {resource.type}
                  </Text>
                </View>

                <Text style={styles.resourceTitle}>
                  {resource.title}
                </Text>

                <Text style={styles.resourceTime}>
                  {resource.duration}
                </Text>

              </TouchableOpacity>

            ))}

          </View>

        </ScrollView>

      </View>

    </View>
  );
}


const styles = StyleSheet.create({

  page: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#F8FBFC",
    minHeight: "100vh",
  },

  /* ================= SIDEBAR ================= */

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

  logoutText: {
    marginLeft: 18,
    fontSize: 16,
    color: "#E45B5B",
    fontWeight: "600",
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

  /* ================= MAIN ================= */

  mainArea: {
    flex: 1,
  },

  topBar: {
    height: 95,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 30,
    borderBottomWidth: 1,
    borderBottomColor: "#EDF2F4",
  },

  searchContainer: {
    width: 510,
    height: 50,
    borderWidth: 1,
    borderColor: "#DFE7EB",
    borderRadius: 28,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
  },

  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    color: "#162D55",
    outlineStyle: "none",
  },

  profileArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  notification: {
    position: "relative",
    marginRight: 8,
  },

  notificationTop: {
    position: "absolute",
    top: -8,
    right: -8,
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: "#8174EA",
    justifyContent: "center",
    alignItems: "center",
  },

  notificationText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#4CC9C0",
    justifyContent: "center",
    alignItems: "center",
  },

  userName: {
    color: "#162D55",
    fontWeight: "700",
    fontSize: 14,
  },

  userRole: {
    color: "#7183A7",
    fontSize: 12,
    marginTop: 2,
  },

  /* ================= SCROLL ================= */

  scrollContent: {
    padding: 30,
    paddingBottom: 60,
    maxWidth: 1350,
    width: "100%",
  },

  /* ================= WELCOME ================= */

  welcomeCard: {
    height: 190,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDEFF0",
    flexDirection: "row",
    overflow: "hidden",
    marginBottom: 30,
  },

  welcomeText: {
    flex: 1,
    padding: 32,
    justifyContent: "center",
  },

  welcomeTitle: {
    fontSize: 31,
    fontWeight: "700",
    color: "#162D55",
  },

  welcomeName: {
    color: "#3FB9B1",
  },

  welcomeDescription: {
    color: "#536584",
    fontSize: 16,
    lineHeight: 25,
    marginTop: 12,
    maxWidth: 600,
  },

  welcomeIllustration: {
    width: 300,
    backgroundColor: "#E8FAF8",
    justifyContent: "center",
    alignItems: "center",
  },

  leafIcon: {
    position: "absolute",
    right: 35,
    top: 35,
  },

  /* ================= SECTIONS ================= */

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 17,
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#162D55",
  },

  viewAll: {
    color: "#397BEA",
    fontSize: 13,
    fontWeight: "600",
  },

  /* ================= QUICK ACTIONS ================= */

  quickActions: {
    flexDirection: "row",
    gap: 17,
    marginBottom: 32,
  },

  actionCard: {
    flex: 1,
    minHeight: 175,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E4ECEF",
  },

  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  actionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#162D55",
    marginBottom: 8,
  },

  actionDescription: {
    color: "#7183A7",
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 13,
    minHeight: 38,
  },

  /* ================= THERAPISTS ================= */

  therapistsRow: {
    flexDirection: "row",
    gap: 17,
    marginBottom: 32,
  },

  therapistCard: {
    flex: 1,
    minHeight: 175,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E4ECEF",
    padding: 15,
    flexDirection: "row",
    flexWrap: "wrap",
  },

  therapistAvatar: {
    width: 72,
    height: 72,
    borderRadius: 15,
    backgroundColor: "#BCECE7",
    justifyContent: "center",
    alignItems: "center",
  },

  therapistInfo: {
    flex: 1,
    marginLeft: 12,
  },

  therapistName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#162D55",
  },

  profession: {
    fontSize: 12,
    color: "#7183A7",
    marginTop: 4,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  rating: {
    fontSize: 12,
    fontWeight: "700",
    color: "#162D55",
    marginLeft: 4,
  },

  reviews: {
    fontSize: 11,
    color: "#8795B2",
    marginLeft: 3,
  },

  specialtyTag: {
    alignSelf: "flex-start",
    backgroundColor: "#E8F8F6",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 7,
  },

  specialtyText: {
    fontSize: 10,
    color: "#318D88",
  },

  profileButton: {
    width: "100%",
    height: 35,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#D5DFEA",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 13,
  },

  profileButtonText: {
    color: "#162D55",
    fontSize: 12,
    fontWeight: "600",
  },

  /* ================= RESOURCES ================= */

  resourcesRow: {
    flexDirection: "row",
    gap: 17,
  },

  resourceCard: {
    flex: 1,
    minHeight: 145,
    borderRadius: 18,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E4ECEF",
  },

  resourceTag: {
    alignSelf: "flex-start",
    backgroundColor: "#EEF3FF",
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },

  resourceTagText: {
    color: "#397BEA",
    fontSize: 11,
    fontWeight: "700",
  },

  resourceTitle: {
    color: "#162D55",
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 22,
    marginTop: 15,
    maxWidth: 220,
  },

  resourceTime: {
    color: "#7183A7",
    fontSize: 12,
    marginTop: 13,
  },

  /* ================= WIDGETS ================= */

  widgetsRow: {
    flexDirection: "row",
    gap: 17,
    marginBottom: 32,
  },

  widgetTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#162D55",
    marginBottom: 14,
  },

  widgetButton: {
    marginTop: 16,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#4CC9C0",
    justifyContent: "center",
    alignItems: "center",
  },

  widgetButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  upcomingCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E4ECEF",
    padding: 22,
  },

  upcomingBody: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  upcomingAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#4CC9C0",
    justifyContent: "center",
    alignItems: "center",
  },

  upcomingName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#162D55",
  },

  upcomingMeta: {
    fontSize: 12,
    color: "#7183A7",
    marginTop: 4,
  },

  upcomingEmpty: {
    fontSize: 13,
    color: "#7183A7",
  },

  statusPill: {
    backgroundColor: "#E8F8F6",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },

  statusPillText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#20A995",
  },

  statusPillPending: {
    backgroundColor: "#FFF4E6",
  },

  statusPillTextPending: {
    color: "#D88A38",
  },

  checkinCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E4ECEF",
    padding: 22,
  },

  checkinSubtitle: {
    fontSize: 12,
    color: "#7183A7",
    marginTop: -10,
    marginBottom: 14,
  },

  checkinMoods: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  checkinMoodOption: {
    alignItems: "center",
    flex: 1,
  },

  checkinMoodCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#F4F7F9",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },

  checkinMoodCircleSelected: {
    borderColor: "#4CC9C0",
    backgroundColor: "#EAF9F7",
  },

  checkinMoodEmoji: {
    fontSize: 20,
  },

  checkinMoodLabel: {
    fontSize: 9,
    color: "#8795B2",
    marginTop: 5,
    textAlign: "center",
  },

  checkinFooter: {
    fontSize: 11,
    color: "#9AA8B9",
    marginTop: 14,
    textAlign: "center",
  },

  /* ================= SUPPORT MODAL ================= */

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(22, 45, 85, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalCard: {
    width: 360,
    maxWidth: "90%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#162D55",
    marginTop: 12,
  },

  modalText: {
    fontSize: 14,
    color: "#536584",
    textAlign: "center",
    lineHeight: 21,
    marginTop: 10,
  },

  modalCallButton: {
    marginTop: 20,
    height: 48,
    width: "100%",
    borderRadius: 24,
    backgroundColor: "#4CC9C0",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  modalCallText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  modalSecondaryButton: {
    marginTop: 10,
    height: 44,
    width: "100%",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#D5DFEA",
    justifyContent: "center",
    alignItems: "center",
  },

  modalSecondaryText: {
    color: "#162D55",
    fontSize: 13,
    fontWeight: "700",
  },

  modalCloseButton: {
    marginTop: 12,
    paddingVertical: 8,
  },

  modalCloseText: {
    color: "#7183A7",
    fontSize: 13,
    fontWeight: "600",
  },

});