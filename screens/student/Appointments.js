import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPost } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useUnreadMessageCount } from "../../hooks/useUnreadMessageCount";
import { toStudentView } from "../../utils/appointmentFormat";

export default function Appointments({
  onDashboard,
  onTherapists,
  onMessages,
  onResources,
  onMoodTracker,
  onProfile,
  onLogout,
  onViewAppointment,
  onSettings,
}) {
  const { user } = useAuth();
  const unreadCount = useUnreadMessageCount();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    apiGet("/appointments?when=all")
      .then(({ appointments }) => setAppointments(appointments.map(toStudentView)))
      .catch(() => {});
  }, []);

  const upcomingAppointments = appointments.filter(
    (appointment) => appointment?.rawStatus !== "completed" && appointment?.rawStatus !== "cancelled"
  );

  const pastAppointments = appointments.filter(
    (appointment) => appointment?.rawStatus === "completed"
  );

  return (
    <View style={styles.container}>

      {/* SIDEBAR */}

      <View style={styles.sidebar}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.sidebarContent}
        >
          {/* LOGO */}

          <View style={styles.logoContainer}>
            <Image
              source={require("../../assets/images/mentra-logo.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          {/* DASHBOARD */}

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

          {/* THERAPISTS */}

          <TouchableOpacity
            style={styles.navItem}
            onPress={onTherapists}
          >
            <Ionicons
              name="people-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Counsellors
            </Text>
          </TouchableOpacity>

          {/* APPOINTMENTS */}

          <TouchableOpacity
            style={styles.navItemActive}
          >
            <Ionicons
              name="calendar-outline"
              size={23}
              color="#32B8B0"
            />

            <Text style={styles.navTextActive}>
              Appointments
            </Text>
          </TouchableOpacity>

          {/* MESSAGES */}

          <TouchableOpacity
            style={styles.navItem}
            onPress={onMessages}
          >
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

          {/* RESOURCES */}

          <TouchableOpacity
            style={styles.navItem}
            onPress={onResources}
          >
            <Ionicons
              name="book-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Resources
            </Text>
          </TouchableOpacity>

          {/* MOOD TRACKER */}

          <TouchableOpacity
           style={styles.navItem}
           onPress={onMoodTracker}
           >
            <Ionicons
              name="happy-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Mood Tracker
            </Text>
          </TouchableOpacity>

          {/* PROFILE */}

          <TouchableOpacity
            style={styles.navItem}
            onPress={onProfile}
          >
            <Ionicons
              name="person-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Profile
            </Text>
          </TouchableOpacity>

          {/* SETTINGS */}

          <TouchableOpacity
           style={styles.navItem}
           onPress={onSettings}
           >
            <Ionicons
              name="settings-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Settings
            </Text>
          </TouchableOpacity>

          {/* HELP */}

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

          {/* LOGOUT */}

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={onLogout}
          >
            <Ionicons
              name="log-out-outline"
              size={23}
              color="#E45B5B"
            />

            <Text style={styles.logoutText}>
              Log Out
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </View>


      {/* MAIN CONTENT */}

      <ScrollView
        style={styles.main}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.mainContent}
      >

        {/* TOP BAR */}

        <View style={styles.topBar}>

          <View>
            <Text style={styles.pageTitle}>
              My Appointments
            </Text>

            <Text style={styles.pageSubtitle}>
              Manage your counselling sessions and appointments.
            </Text>
          </View>

          <View style={styles.profilePreview}>

            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={22}
                color="#FFFFFF"
              />
            </View>

            <View>
              <Text style={styles.profileName}>
                {user?.name}
              </Text>

              <Text style={styles.profileRole}>
                Student
              </Text>
            </View>

          </View>

        </View>


        {/* SUMMARY CARDS */}

        <View style={styles.summaryContainer}>

          <View style={styles.summaryCard}>

            <View style={styles.summaryIcon}>
              <Ionicons
                name="calendar-outline"
                size={25}
                color="#4CC9C0"
              />
            </View>

            <View>
              <Text style={styles.summaryNumber}>
                {upcomingAppointments.length}
              </Text>

              <Text style={styles.summaryLabel}>
                Upcoming
              </Text>
            </View>

          </View>


          <View style={styles.summaryCard}>

            <View style={styles.summaryIcon}>
              <Ionicons
                name="checkmark-circle-outline"
                size={25}
                color="#4CC9C0"
              />
            </View>

            <View>
              <Text style={styles.summaryNumber}>
                {pastAppointments.length}
              </Text>

              <Text style={styles.summaryLabel}>
                Completed
              </Text>
            </View>

          </View>


          <View style={styles.summaryCard}>

            <View style={styles.summaryIcon}>
              <Ionicons
                name="time-outline"
                size={25}
                color="#4CC9C0"
              />
            </View>

            <View>
              <Text style={styles.summaryNumber}>
                {appointments.length}
              </Text>

              <Text style={styles.summaryLabel}>
                Total Sessions
              </Text>
            </View>

          </View>

        </View>


        {/* UPCOMING */}

        <View style={styles.sectionHeader}>

          <View>
            <Text style={styles.sectionTitle}>
              Upcoming Appointments
            </Text>

            <Text style={styles.sectionSubtitle}>
              Your scheduled counselling sessions.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.bookButton}
            onPress={onTherapists}
          >
            <Ionicons
              name="add"
              size={19}
              color="#FFFFFF"
            />

            <Text style={styles.bookButtonText}>
              Book Appointment
            </Text>
          </TouchableOpacity>

        </View>


        {upcomingAppointments.length === 0 ? (

          <View style={styles.emptyCard}>

            <View style={styles.emptyIcon}>
              <Ionicons
                name="calendar-outline"
                size={40}
                color="#4CC9C0"
              />
            </View>

            <Text style={styles.emptyTitle}>
              No upcoming appointments
            </Text>

            <Text style={styles.emptyText}>
              You don't have any scheduled counselling
              sessions yet.
            </Text>

            <TouchableOpacity
              style={styles.emptyButton}
              onPress={onTherapists}
            >
              <Text style={styles.emptyButtonText}>
                Find a Counsellor
              </Text>
            </TouchableOpacity>

          </View>

        ) : (

          upcomingAppointments.map((appointment, index) => (

            <AppointmentCard
              key={index}
              appointment={appointment}
              onView={() =>
                onViewAppointment &&
                onViewAppointment(appointment)
              }
            />

          ))

        )}


        {/* PAST APPOINTMENTS */}

        <View style={styles.pastHeader}>

          <Text style={styles.sectionTitle}>
            Past Appointments
          </Text>

          <Text style={styles.sectionSubtitle}>
            Your previous counselling sessions.
          </Text>

        </View>


        {pastAppointments.length === 0 ? (

          <View style={styles.emptyPastCard}>

            <Ionicons
              name="time-outline"
              size={28}
              color="#9AA7B8"
            />

            <Text style={styles.emptyPastText}>
              No past appointments yet.
            </Text>

          </View>

        ) : (

          pastAppointments.map((appointment, index) => (

            <AppointmentCard
              key={index}
              appointment={appointment}
              past
              onView={() =>
                onViewAppointment &&
                onViewAppointment(appointment)
              }
            />

          ))

        )}

        <View style={styles.bottomSpace} />

      </ScrollView>

    </View>
  );
}


/* APPOINTMENT CARD */

function AppointmentCard({
  appointment,
  past = false,
  onView,
}) {
  const therapist = appointment?.therapist;
  const [review, setReview] = useState(appointment?.review || null);
  const [selectedRating, setSelectedRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const submitReview = async () => {
    if (!selectedRating || submitting) return;
    setSubmitting(true);
    try {
      const { review } = await apiPost(`/appointments/${appointment.id}/review`, { rating: selectedRating });
      setReview(review);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.appointmentCard}>
    <View style={styles.appointmentCardRow}>

      <View style={styles.cardLeft}>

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
              size={32}
              color="#4CC9C0"
            />

          )}

        </View>

        <View style={styles.therapistInfo}>

          <View style={styles.nameRow}>

            <Text style={styles.therapistName}>
              {therapist?.name || "Your Counsellor"}
            </Text>

            {!past && (
  <View
    style={[
      styles.confirmedBadge,
      appointment?.status === "Pending" &&
        styles.pendingBadge,
      appointment?.status === "Declined" &&
        styles.declinedBadge,
    ]}
  >

    <Ionicons
      name={
        appointment?.status === "Pending"
          ? "time-outline"
          : appointment?.status === "Declined"
          ? "close-circle-outline"
          : "checkmark-circle"
      }
      size={14}
      color={
        appointment?.status === "Pending"
          ? "#D88A38"
          : appointment?.status === "Declined"
          ? "#E45B5B"
          : "#32B8B0"
      }
    />

    <Text
      style={[
        styles.confirmedText,
        appointment?.status === "Pending" &&
          styles.pendingText,
        appointment?.status === "Declined" &&
          styles.declinedText,
      ]}
    >
      {appointment?.status || "Pending"}
    </Text>

  </View>
)}

            {past && (
              <View style={styles.completedBadge}>

                <Ionicons
                  name="checkmark-circle"
                  size={14}
                  color="#718096"
                />

                <Text style={styles.completedText}>
                  Completed
                </Text>

              </View>
            )}

          </View>

          <Text style={styles.therapistTitle}>
            {therapist?.title || "Licensed Counsellor"}
          </Text>

        </View>

      </View>


      {/* DETAILS */}

      <View style={styles.cardDetails}>

        <View style={styles.detailItem}>

          <Ionicons
            name="calendar-outline"
            size={18}
            color="#4CC9C0"
          />

          <View>
            <Text style={styles.detailLabel}>
              Date
            </Text>

            <Text style={styles.detailValue}>
              {appointment?.date || "Not selected"}
            </Text>
          </View>

        </View>


        <View style={styles.detailItem}>

          <Ionicons
            name="time-outline"
            size={18}
            color="#4CC9C0"
          />

          <View>
            <Text style={styles.detailLabel}>
              Time
            </Text>

            <Text style={styles.detailValue}>
              {appointment?.time || "Not selected"}
            </Text>
          </View>

        </View>


        <View style={styles.detailItem}>

          <Ionicons
            name={
              appointment?.sessionType === "Chat Session"
                ? "chatbubble-outline"
                : "videocam-outline"
            }
            size={18}
            color="#4CC9C0"
          />

          <View>
            <Text style={styles.detailLabel}>
              Session
            </Text>

            <Text style={styles.detailValue}>
              {appointment?.sessionType ||
                "Video Session"}
            </Text>
          </View>

        </View>

      </View>


      {/* ACTION */}

      <TouchableOpacity
        style={styles.viewButton}
        onPress={onView}
      >

        <Text style={styles.viewButtonText}>
          View Details
        </Text>

        <Ionicons
          name="chevron-forward"
          size={18}
          color="#4CC9C0"
        />

      </TouchableOpacity>

      </View>

      {past && (
        <View style={styles.reviewSection}>
          {review ? (
            <View style={styles.reviewGivenRow}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Ionicons
                  key={n}
                  name={n <= review.rating ? "star" : "star-outline"}
                  size={16}
                  color="#F6B73C"
                />
              ))}
              <Text style={styles.reviewGivenText}>You rated this session</Text>
            </View>
          ) : (
            <View style={styles.rateRow}>
              <Text style={styles.rateLabel}>Rate this session:</Text>
              <View style={styles.rateStars}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <TouchableOpacity key={n} onPress={() => setSelectedRating(n)}>
                    <Ionicons
                      name={n <= selectedRating ? "star" : "star-outline"}
                      size={20}
                      color="#F6B73C"
                    />
                  </TouchableOpacity>
                ))}
              </View>
              {selectedRating > 0 && (
                <TouchableOpacity style={styles.rateSubmit} onPress={submitReview} disabled={submitting}>
                  <Text style={styles.rateSubmitText}>{submitting ? "Submitting..." : "Submit"}</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      )}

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

  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    paddingHorizontal: 15,
    marginTop: 25,
    borderRadius: 14,
  },

  logoutText: {
    marginLeft: 18,
    fontSize: 16,
    color: "#E45B5B",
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


  /* TOP BAR */

  topBar: {
    minHeight: 105,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  pageTitle: {
    fontSize: 30,
    fontWeight: "700",
    color: "#13294B",
  },

  pageSubtitle: {
    marginTop: 7,
    color: "#718096",
    fontSize: 15,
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


  /* SUMMARY */

  summaryContainer: {
    flexDirection: "row",
    gap: 18,
    marginBottom: 35,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1EAEE",
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  summaryIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#EAF9F8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  summaryNumber: {
    fontSize: 25,
    fontWeight: "700",
    color: "#13294B",
  },

  summaryLabel: {
    marginTop: 3,
    color: "#718096",
    fontSize: 13,
  },


  /* SECTION */

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: "#13294B",
  },

  sectionSubtitle: {
    marginTop: 5,
    color: "#718096",
    fontSize: 14,
  },

  bookButton: {
    height: 45,
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: "#4CC9C0",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  bookButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },


  /* APPOINTMENT CARD */

  appointmentCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1EAEE",
    borderRadius: 17,
    padding: 22,
    marginBottom: 15,
  },

  appointmentCardRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  reviewSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#EEF2F4",
  },

  rateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flexWrap: "wrap",
  },

  rateLabel: {
    fontSize: 13,
    color: "#718096",
    fontWeight: "600",
  },

  rateStars: {
    flexDirection: "row",
    gap: 3,
  },

  rateSubmit: {
    backgroundColor: "#4CC9C0",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
  },

  rateSubmitText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },

  reviewGivenRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  reviewGivenText: {
    fontSize: 12,
    color: "#9AA7B8",
  },

  cardLeft: {
    flex: 1.4,
    flexDirection: "row",
    alignItems: "center",
  },

  therapistImageContainer: {
    width: 68,
    height: 68,
    borderRadius: 34,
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
    marginLeft: 15,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },

  therapistName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#13294B",
  },

  therapistTitle: {
    marginTop: 5,
    color: "#718096",
    fontSize: 13,
  },

  confirmedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#EAF9F8",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },

  confirmedText: {
    color: "#32B8B0",
    fontSize: 11,
    fontWeight: "600",
  },

  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#F0F2F4",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },

  completedText: {
    color: "#718096",
    fontSize: 11,
    fontWeight: "600",
  },


  /* DETAILS */

  cardDetails: {
    flex: 1.5,
    flexDirection: "row",
    justifyContent: "space-around",
  },

  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 8,
  },

  detailLabel: {
    color: "#9AA7B8",
    fontSize: 11,
    marginLeft: 8,
  },

  detailValue: {
    color: "#13294B",
    fontSize: 13,
    fontWeight: "600",
    marginLeft: 8,
    marginTop: 3,
  },


  /* VIEW */

  viewButton: {
    height: 42,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: "#DCE7EA",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginLeft: 15,
  },

  viewButtonText: {
    color: "#4CC9C0",
    fontSize: 13,
    fontWeight: "600",
  },


  /* EMPTY */

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1EAEE",
    borderRadius: 17,
    padding: 45,
    alignItems: "center",
  },

  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#EAF9F8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#13294B",
  },

  emptyText: {
    marginTop: 7,
    color: "#718096",
    fontSize: 14,
    textAlign: "center",
  },

  emptyButton: {
    marginTop: 20,
    backgroundColor: "#4CC9C0",
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 9,
  },

  emptyButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },


  /* PAST */

  pastHeader: {
    marginTop: 40,
    marginBottom: 18,
  },

  emptyPastCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1EAEE",
    borderRadius: 15,
    minHeight: 100,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  emptyPastText: {
    color: "#9AA7B8",
    fontSize: 14,
  },

  bottomSpace: {
    height: 40,
  },

pendingBadge: {
  backgroundColor: "#FFF4E6",
},

pendingText: {
  color: "#D88A38",
},

declinedBadge: {
  backgroundColor: "#FDECEC",
},

declinedText: {
  color: "#E45B5B",
},

});