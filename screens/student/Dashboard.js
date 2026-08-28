import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function DashboardScreen({
  onLogout,
  onTherapists,
  onAppointments,
  onMessages,
  onResources,
  onProfile,
  onViewProfile,
  onMoodTracker,
  onSettings,
  onNotifications,
}) {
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

  const therapists = [
    {
      name: "Dr. Kofi Asare",
      profession: "Counselling Psychologist",
      rating: "4.9",
      reviews: "124",
      specialty: ["Anxiety", "Stress"],
    },
    {
      name: "Dr. Efua Darko",
      profession: "Clinical Psychologist",
      rating: "4.8",
      reviews: "98",
      specialty: ["Depression", "Self-esteem"],
    },
    {
      name: "Dr. Ama Serwaa",
      profession: "Mental Health Specialist",
      rating: "4.9",
      reviews: "156",
      specialty: ["Trauma", "Relationships"],
    },
  ];

  const resources = [
    {
      type: "Article",
      title: "5 Ways to Manage Exam Stress",
      time: "5 min read",
    },
    {
      type: "Video",
      title: "Understanding Anxiety",
      time: "12 min watch",
    },
    {
      type: "Guide",
      title: "Building Healthy Habits",
      time: "8 min read",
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

            <View style={styles.notificationBadge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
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

          <TouchableOpacity style={styles.helpButton}>
            <Text style={styles.helpButtonText}>
              Need Help Now?
            </Text>
          </TouchableOpacity>

        </View>

        </ScrollView>

      </View>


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
              placeholder="Search for therapists, resources..."
              placeholderTextColor="#8795B2"
              style={styles.searchInput}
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

              <View style={styles.notificationTop}>
                <Text style={styles.notificationText}>
                  2
                </Text>
              </View>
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
                Ama Owusu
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
                  Ama!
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

            <TouchableOpacity>
              <Text style={styles.viewAll}>
                View all
              </Text>
            </TouchableOpacity>

          </View>

          <View style={styles.therapistsRow}>

            {therapists.map((therapist, index) => (

              <View
                key={index}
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
                    {therapist.profession}
                  </Text>

                  <View style={styles.ratingRow}>

                    <Ionicons
                      name="star"
                      size={15}
                      color="#F5B82E"
                    />

                    <Text style={styles.rating}>
                      {therapist.rating}
                    </Text>

                    <Text style={styles.reviews}>
                      ({therapist.reviews})
                    </Text>

                  </View>

                  <View style={styles.specialtyTag}>
                    <Text style={styles.specialtyText}>
                      {therapist.specialty.join(" • ")}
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

            <TouchableOpacity>
              <Text style={styles.viewAll}>
                View all
              </Text>
            </TouchableOpacity>

          </View>

          <View style={styles.resourcesRow}>

            {resources.map((resource, index) => (

              <TouchableOpacity
                key={index}
                style={styles.resourceCard}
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
                  {resource.time}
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

});