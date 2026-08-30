import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useUnreadMessageCount } from "../../hooks/useUnreadMessageCount";

export default function AppointmentConfirmation({
  appointment,
  onViewAppointments,
  onDashboard,
  onTherapists,
  onMessages,
  onResources,
  onMoodTracker,
  onProfile,
  onSettings,
  onLogout,
}) {
  const therapist = appointment?.therapist;
  const unreadCount = useUnreadMessageCount();

  return (
    <View style={styles.container}>

      {/* SIDEBAR */}

      <View style={styles.sidebar}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.sidebarContent}
        >
          <View style={styles.logoContainer}>
            <Image
              source={require("../../assets/images/mentra-logo.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <TouchableOpacity
            style={styles.navItem}
            onPress={onDashboard}
          >
            <Ionicons
              name="home-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Dashboard
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={onTherapists}>
            <Ionicons
              name="people-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Therapists
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItemActive} onPress={onViewAppointments}>
            <Ionicons
              name="calendar-outline"
              size={23}
              color="#32B8B0"
            />

            <Text style={styles.navTextActive}>
              Appointments
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={onMessages}>
            <Ionicons
              name="chatbubble-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Messages
            </Text>

            {unreadCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {unreadCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={onResources}>
            <Ionicons
              name="book-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Resources
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={onMoodTracker}>
            <Ionicons
              name="happy-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Mood Tracker
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={onProfile}>
            <Ionicons
              name="person-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Profile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={onSettings}>
            <Ionicons
              name="settings-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Settings
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Ionicons
              name="help-circle-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Help & Support
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={onLogout}>
            <Ionicons
              name="log-out-outline"
              size={23}
              color="#E45B5B"
            />

            <Text style={[styles.navText, { color: "#E45B5B" }]}>
              Log Out
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>


      {/* MAIN CONTENT */}

      <ScrollView
        style={styles.main}
        contentContainerStyle={styles.mainContent}
        showsVerticalScrollIndicator={false}
      >

        {/* TOP BAR */}

        <View style={styles.topBar}>
          <View />

          <View style={styles.profilePreview}>

            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={23}
                color="#FFFFFF"
              />
            </View>

            <View>
              <Text style={styles.profileName}>
                Ama Owusu
              </Text>

              <Text style={styles.profileRole}>
                Student
              </Text>
            </View>

          </View>
        </View>


        {/* CONFIRMATION */}

        <View style={styles.confirmationContainer}>

          {/* SUCCESS ICON */}

          <View style={styles.successCircle}>
            <Ionicons
              name="checkmark"
              size={55}
              color="#FFFFFF"
            />
          </View>


          <Text style={styles.title}>
            Appointment Confirmed!
          </Text>

          <Text style={styles.subtitle}>
            Your counselling appointment has been successfully
            booked.
          </Text>


          {/* APPOINTMENT CARD */}

          <View style={styles.appointmentCard}>

            <Text style={styles.cardTitle}>
              Appointment Details
            </Text>


            {/* THERAPIST */}

            <View style={styles.therapistRow}>

              <View style={styles.therapistImageContainer}>

                {therapist?.image ? (
                  <Image
                    source={therapist.image}
                    style={styles.therapistImage}
                    resizeMode="cover"
                  />
                ) : (
                  <Ionicons
                    name="person"
                    size={38}
                    color="#4CC9C0"
                  />
                )}

              </View>

              <View style={styles.therapistInfo}>

                <Text style={styles.therapistName}>
                  {therapist?.name || "Your Therapist"}
                </Text>

                <Text style={styles.therapistTitle}>
                  {therapist?.title || "Licensed Counsellor"}
                </Text>

                <View style={styles.ratingRow}>

                  <Ionicons
                    name="star"
                    size={15}
                    color="#F6B73C"
                  />

                  <Text style={styles.rating}>
                    {therapist?.rating || "4.9"}
                  </Text>

                  <Text style={styles.reviews}>
                    ({therapist?.reviews || "48 reviews"})
                  </Text>

                </View>

              </View>

            </View>


            <View style={styles.divider} />


            {/* DATE */}

            <View style={styles.detailRow}>

              <View style={styles.detailIcon}>
                <Ionicons
                  name="calendar-outline"
                  size={22}
                  color="#4CC9C0"
                />
              </View>

              <View>
                <Text style={styles.detailLabel}>
                  Date
                </Text>

                <Text style={styles.detailValue}>
                  {appointment?.date || "Date not selected"}
                </Text>
              </View>

            </View>


            {/* TIME */}

            <View style={styles.detailRow}>

              <View style={styles.detailIcon}>
                <Ionicons
                  name="time-outline"
                  size={22}
                  color="#4CC9C0"
                />
              </View>

              <View>
                <Text style={styles.detailLabel}>
                  Time
                </Text>

                <Text style={styles.detailValue}>
                  {appointment?.time || "Time not selected"}
                </Text>
              </View>

            </View>


            {/* SESSION */}

            <View style={styles.detailRow}>

              <View style={styles.detailIcon}>
                <Ionicons
                  name={
                    appointment?.sessionType ===
                    "Chat Session"
                      ? "chatbubble-outline"
                      : "videocam-outline"
                  }
                  size={22}
                  color="#4CC9C0"
                />
              </View>

              <View>
                <Text style={styles.detailLabel}>
                  Session Type
                </Text>

                <Text style={styles.detailValue}>
                  {appointment?.sessionType ||
                    "Video Session"}
                </Text>
              </View>

            </View>


            {/* STATUS */}

            <View style={styles.statusContainer}>

              <View style={styles.statusIcon}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color="#32B8B0"
                />
              </View>

              <View>
                <Text style={styles.statusTitle}>
                  Booking Confirmed
                </Text>

                <Text style={styles.statusText}>
                  Your appointment is confirmed.
                </Text>
              </View>

            </View>

          </View>


          {/* REMINDER */}

          <View style={styles.reminder}>

            <Ionicons
              name="information-circle-outline"
              size={22}
              color="#4CC9C0"
            />

            <Text style={styles.reminderText}>
              You will receive a reminder before your
              appointment. Please make sure you are available
              at the scheduled time.
            </Text>

          </View>


          {/* BUTTONS */}

          <View style={styles.buttons}>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={onViewAppointments}
            >
              <Ionicons
                name="calendar-outline"
                size={19}
                color="#FFFFFF"
              />

              <Text style={styles.primaryButtonText}>
                View My Appointments
              </Text>
            </TouchableOpacity>


            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={onDashboard}
            >
              <Text style={styles.secondaryButtonText}>
                Back to Dashboard
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      </ScrollView>

    </View>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#F8FBFC",
  },

  /* SIDEBAR */

  sidebar: {
    width: 270,
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderRightWidth: 1,
    borderRightColor: "#E8EEF2",
  },

  sidebarContent: {
    paddingVertical: 20,
    paddingHorizontal: 18,
    paddingBottom: 40,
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

  navItem: {
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    paddingHorizontal: 15,
    marginBottom: 5,
    borderRadius: 14,
  },

  navItemActive: {
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    paddingHorizontal: 15,
    marginBottom: 5,
    borderRadius: 14,
    backgroundColor: "#EAF9F8",
  },

  navText: {
    marginLeft: 18,
    fontSize: 16,
    color: "#52637A",
  },

  navTextActive: {
    marginLeft: 18,
    fontSize: 16,
    fontWeight: "600",
    color: "#13294B",
  },

  badge: {
    marginLeft: "auto",
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: "#8074E8",
    justifyContent: "center",
    alignItems: "center",
  },

  badgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },


  /* MAIN */

  main: {
    flex: 1,
  },

  mainContent: {
    paddingHorizontal: 35,
    paddingBottom: 60,
  },

  topBar: {
    height: 90,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  profilePreview: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: "#4CC9C0",
    justifyContent: "center",
    alignItems: "center",
  },

  profileName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#13294B",
  },

  profileRole: {
    fontSize: 13,
    color: "#718096",
    marginTop: 2,
  },


  /* CONFIRMATION */

  confirmationContainer: {
    maxWidth: 850,
    width: "100%",
    alignSelf: "center",
    alignItems: "center",
    paddingTop: 30,
  },

  successCircle: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: "#4CC9C0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  title: {
    fontSize: 34,
    fontWeight: "700",
    color: "#13294B",
    textAlign: "center",
  },

  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: "#718096",
    textAlign: "center",
    maxWidth: 600,
    lineHeight: 25,
  },


  /* APPOINTMENT CARD */

  appointmentCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E1EAEE",
    padding: 30,
    marginTop: 30,
  },

  cardTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: "#13294B",
    marginBottom: 25,
  },

  therapistRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  therapistImageContainer: {
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: "#EAF9F8",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  therapistImage: {
    width: "100%",
    height: "100%",
  },

  therapistInfo: {
    marginLeft: 18,
  },

  therapistName: {
    fontSize: 19,
    fontWeight: "700",
    color: "#13294B",
  },

  therapistTitle: {
    marginTop: 5,
    color: "#718096",
    fontSize: 14,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 7,
  },

  rating: {
    marginLeft: 5,
    fontSize: 13,
    fontWeight: "700",
    color: "#13294B",
  },

  reviews: {
    marginLeft: 4,
    color: "#718096",
    fontSize: 12,
  },

  divider: {
    height: 1,
    backgroundColor: "#E9EFF2",
    marginVertical: 25,
  },


  /* DETAILS */

  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },

  detailIcon: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#EAF9F8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  detailLabel: {
    fontSize: 12,
    color: "#8A98A8",
    marginBottom: 4,
  },

  detailValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#13294B",
  },


  /* STATUS */

  statusContainer: {
    marginTop: 5,
    padding: 15,
    borderRadius: 12,
    backgroundColor: "#F0FAF8",
    flexDirection: "row",
    alignItems: "center",
  },

  statusIcon: {
    marginRight: 12,
  },

  statusTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#32B8B0",
  },

  statusText: {
    marginTop: 3,
    fontSize: 12,
    color: "#718096",
  },


  /* REMINDER */

  reminder: {
    width: "100%",
    marginTop: 18,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#F0FAF8",
    flexDirection: "row",
    alignItems: "flex-start",
  },

  reminderText: {
    flex: 1,
    marginLeft: 10,
    color: "#52637A",
    fontSize: 13,
    lineHeight: 21,
  },


  /* BUTTONS */

  buttons: {
    width: "100%",
    marginTop: 25,
    alignItems: "center",
  },

  primaryButton: {
    width: "100%",
    height: 52,
    borderRadius: 12,
    backgroundColor: "#4CC9C0",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  secondaryButton: {
    marginTop: 12,
    paddingVertical: 12,
  },

  secondaryButtonText: {
    color: "#52637A",
    fontSize: 14,
    fontWeight: "600",
  },

});