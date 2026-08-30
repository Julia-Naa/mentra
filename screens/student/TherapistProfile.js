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
import { apiGet } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useUnreadMessageCount } from "../../hooks/useUnreadMessageCount";

export default function TherapistProfile({
  therapist,
  onBack,
  onBookAppointment,
  onMessage,
  onDashboard,
  onAppointments,
  onResources,
  onMoodTracker,
  onProfile,
  onSettings,
  onNotifications,
  onLogout,
}) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (!therapist?.id) return;
    apiGet(`/therapists/${therapist.id}/reviews`)
      .then(({ reviews }) => setReviews(reviews))
      .catch(() => {});
  }, [therapist]);
  const unreadCount = useUnreadMessageCount();
  // Safety check in case no therapist was selected
  if (!therapist) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons
          name="person-outline"
          size={60}
          color="#4CC9C0"
        />

        <Text style={styles.errorTitle}>
          Therapist not found
        </Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backButtonText}>
            Back to Therapists
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* ================= SIDEBAR ================= */}

      <View style={styles.sidebar}>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.sidebarContent}
        >

          {/* Logo */}

          <View style={styles.logoContainer}>
            <Image
              source={require("../../assets/images/mentra-logo.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          {/* Dashboard */}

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

          {/* Therapists */}

          <TouchableOpacity
            style={styles.navItemActive}
            onPress={onBack}
          >
            <Ionicons
              name="people-outline"
              size={23}
              color="#32B8B0"
            />

            <Text style={styles.navTextActive}>
              Therapists
            </Text>
          </TouchableOpacity>

          {/* Appointments */}

          <TouchableOpacity style={styles.navItem} onPress={onAppointments}>
            <Ionicons
              name="calendar-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Appointments
            </Text>
          </TouchableOpacity>

          {/* Messages */}

          <TouchableOpacity style={styles.navItem} onPress={onMessage}>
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

          {/* Resources */}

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

          {/* Mood Tracker */}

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

          {/* Profile */}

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

          {/* Settings */}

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

          {/* Help */}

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


      {/* ================= MAIN CONTENT ================= */}

      <ScrollView
        style={styles.main}
        showsVerticalScrollIndicator={false}
      >

        {/* TOP BAR */}

        <View style={styles.topBar}>

          <TouchableOpacity
            style={styles.backLink}
            onPress={onBack}
          >
            <Ionicons
              name="arrow-back"
              size={21}
              color="#52637A"
            />

            <Text style={styles.backText}>
              Back to Therapists
            </Text>
          </TouchableOpacity>


          <View style={styles.profilePreview}>

            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={24}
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


        {/* PROFILE HERO */}

        <View style={styles.profileHero}>

          <View style={styles.photoContainer}>

            <Image
              source={require("../../assets/images/hero.png")}
              style={styles.therapistImage}
              resizeMode="cover"
            />

            {therapist.acceptingAppointments && <View style={styles.onlineIndicator} />}

          </View>


          <View style={styles.heroInfo}>

            <View style={styles.verifiedRow}>

              <Text style={styles.therapistName}>
                {therapist.name}
              </Text>

              <Ionicons
                name="checkmark-circle"
                size={22}
                color="#4CC9C0"
              />

            </View>

            <Text style={styles.therapistTitle}>
              {therapist.title}
            </Text>

            <View style={styles.ratingRow}>

              <Ionicons
                name="star"
                size={18}
                color="#F6B73C"
              />

              {therapist.reviewCount > 0 ? (
                <>
                  <Text style={styles.rating}>
                    {therapist.rating}
                  </Text>

                  <Text style={styles.reviews}>
                    ({therapist.reviewCount} review{therapist.reviewCount === 1 ? "" : "s"})
                  </Text>
                </>
              ) : (
                <Text style={styles.reviews}>
                  No reviews yet
                </Text>
              )}

            </View>


            <View style={styles.locationRow}>

              <Ionicons
                name={therapist.acceptingAppointments ? "checkmark-circle" : "close-circle-outline"}
                size={18}
                color={therapist.acceptingAppointments ? "#32B8B0" : "#9AA7B8"}
              />

              <Text style={styles.locationText}>
                {therapist.acceptingAppointments ? "Accepting new appointments" : "Not currently accepting"}
              </Text>

            </View>


            <View style={styles.heroButtons}>

              <TouchableOpacity
                style={styles.messageButton}
                onPress={onMessage}
              >
                <Ionicons
                  name="chatbubble-outline"
                  size={18}
                  color="#32B8B0"
                />

                <Text style={styles.messageButtonText}>
                  Send Message
                </Text>
              </TouchableOpacity>


              <TouchableOpacity
                style={styles.bookButton}
                onPress={onBookAppointment}
              >
                <Ionicons
                  name="calendar-outline"
                  size={18}
                  color="#FFFFFF"
                />

                <Text style={styles.bookButtonText}>
                  Book Appointment
                </Text>
              </TouchableOpacity>

            </View>

          </View>

        </View>


        {/* CONTENT GRID */}

        <View style={styles.contentGrid}>

          {/* LEFT COLUMN */}

          <View style={styles.leftColumn}>

            {/* About */}

            <View style={styles.card}>

              <Text style={styles.cardTitle}>
                About
              </Text>

              <Text style={styles.description}>
                {therapist.bio ||
                  `${therapist.name} is a compassionate mental health professional dedicated to helping students navigate academic pressure, personal challenges and emotional wellbeing.`}
              </Text>

            </View>


            {/* Specializations */}

            <View style={styles.card}>

              <Text style={styles.cardTitle}>
                Areas of Specialization
              </Text>

              <View style={styles.specialties}>

                {therapist.specializations.map(
                  (specialty, index) => (
                    <View
                      key={index}
                      style={styles.specialtyTag}
                    >
                      <Text style={styles.specialtyText}>
                        {specialty}
                      </Text>
                    </View>
                  )
                )}

              </View>

            </View>


            {/* Qualifications */}

            <View style={styles.card}>

              <Text style={styles.cardTitle}>
                Qualifications
              </Text>

              {therapist.qualifications.length === 0 ? (
                <Text style={styles.description}>No qualifications listed yet.</Text>
              ) : (
                therapist.qualifications.map((qualification, index) => (
                  <View style={styles.infoRow} key={index}>
                    <Ionicons
                      name="ribbon-outline"
                      size={22}
                      color="#4CC9C0"
                    />
                    <View style={styles.infoText}>
                      <Text style={styles.infoTitle}>
                        {qualification}
                      </Text>
                    </View>
                  </View>
                ))
              )}

            </View>

            {/* Reviews */}

            <View style={styles.card}>

              <Text style={styles.cardTitle}>
                Student Reviews
              </Text>

              {reviews.length === 0 ? (
                <Text style={styles.description}>No reviews yet.</Text>
              ) : (
                reviews.map((review) => (
                  <View style={styles.reviewItem} key={review.id}>
                    <View style={styles.reviewHeader}>
                      <Text style={styles.reviewerName}>{review.student.name}</Text>
                      <View style={styles.reviewStars}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Ionicons
                            key={n}
                            name={n <= review.rating ? "star" : "star-outline"}
                            size={14}
                            color="#F6B73C"
                          />
                        ))}
                      </View>
                    </View>
                    {!!review.comment && (
                      <Text style={styles.reviewComment}>{review.comment}</Text>
                    )}
                  </View>
                ))
              )}

            </View>

          </View>


          {/* RIGHT COLUMN */}

          <View style={styles.rightColumn}>

            {/* Availability */}

            <View style={styles.card}>

              <Text style={styles.cardTitle}>
                Availability
              </Text>

              <View style={styles.availabilityBox}>

                <Ionicons
                  name={therapist.acceptingAppointments ? "checkmark-circle" : "close-circle-outline"}
                  size={22}
                  color={therapist.acceptingAppointments ? "#32B8B0" : "#9AA7B8"}
                />

                <View style={styles.infoText}>

                  <Text style={styles.infoTitle}>
                    {therapist.acceptingAppointments ? "Accepting new appointments" : "Not currently accepting"}
                  </Text>

                  <Text style={styles.infoSubtitle}>
                    See open times on the booking page
                  </Text>

                </View>

              </View>

            </View>


            {/* Session Information */}

            <View style={styles.card}>

              <Text style={styles.cardTitle}>
                Session Information
              </Text>

              <View style={styles.sessionRow}>

                <Ionicons
                  name="videocam-outline"
                  size={21}
                  color="#4CC9C0"
                />

                <Text style={styles.sessionText}>
                  Online video sessions
                </Text>

              </View>

              <View style={styles.sessionRow}>

                <Ionicons
                  name="time-outline"
                  size={21}
                  color="#4CC9C0"
                />

                <Text style={styles.sessionText}>
                  45 - 60 minute sessions
                </Text>

              </View>

              <View style={styles.sessionRow}>

                <Ionicons
                  name="lock-closed-outline"
                  size={21}
                  color="#4CC9C0"
                />

                <Text style={styles.sessionText}>
                  Private & confidential
                </Text>

              </View>

            </View>

          </View>

        </View>


        {/* FOOTER SPACE */}

        <View style={styles.bottomSpace} />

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
    paddingHorizontal: 35,
  },

  topBar: {
    height: 90,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  backText: {
    color: "#52637A",
    fontSize: 15,
    fontWeight: "600",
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


  /* PROFILE HERO */

  profileHero: {
    backgroundColor: "#EAF9F8",
    borderRadius: 22,
    padding: 35,
    flexDirection: "row",
    alignItems: "center",
  },

  photoContainer: {
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: "#D6F3F1",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
  },

  therapistImage: {
    width: "100%",
    height: "100%",
  },

  onlineIndicator: {
    position: "absolute",
    bottom: 10,
    right: 15,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#43C59E",
    borderWidth: 4,
    borderColor: "#FFFFFF",
  },

  heroInfo: {
    marginLeft: 40,
    flex: 1,
  },

  verifiedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  therapistName: {
    fontSize: 32,
    fontWeight: "700",
    color: "#13294B",
  },

  therapistTitle: {
    marginTop: 6,
    fontSize: 17,
    color: "#52637A",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
  },

  rating: {
    marginLeft: 7,
    fontSize: 15,
    fontWeight: "700",
    color: "#13294B",
  },

  reviews: {
    marginLeft: 5,
    color: "#718096",
    fontSize: 14,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },

  locationText: {
    marginLeft: 7,
    color: "#718096",
    fontSize: 14,
  },

  heroButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 25,
  },

  messageButton: {
    height: 45,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#4CC9C0",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  messageButtonText: {
    color: "#32B8B0",
    fontWeight: "600",
    fontSize: 14,
  },

  bookButton: {
    height: 45,
    paddingHorizontal: 22,
    borderRadius: 10,
    backgroundColor: "#4CC9C0",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  bookButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },


  /* CONTENT */

  contentGrid: {
    flexDirection: "row",
    gap: 20,
    marginTop: 25,
  },

  leftColumn: {
    flex: 1.5,
    gap: 20,
  },

  rightColumn: {
    flex: 1,
    gap: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E4ECF1",
    padding: 25,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#13294B",
    marginBottom: 18,
  },

  description: {
    fontSize: 15,
    lineHeight: 25,
    color: "#718096",
    marginBottom: 12,
  },


  /* SPECIALTIES */

  specialties: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  specialtyTag: {
    backgroundColor: "#EAF9F8",
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },

  specialtyText: {
    color: "#32B8B0",
    fontSize: 13,
    fontWeight: "600",
  },


  /* INFO */

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  infoText: {
    marginLeft: 12,
  },

  infoTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#13294B",
  },

  infoSubtitle: {
    marginTop: 4,
    color: "#718096",
    fontSize: 13,
  },

  /* REVIEWS */

  reviewItem: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#EEF2F4",
  },

  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  reviewerName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#13294B",
  },

  reviewStars: {
    flexDirection: "row",
    gap: 2,
  },

  reviewComment: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 20,
    color: "#718096",
  },


  /* AVAILABILITY */

  availabilityBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0FAF8",
    padding: 15,
    borderRadius: 12,
    marginBottom: 18,
  },

  scheduleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF2F4",
  },

  day: {
    fontSize: 13,
    color: "#52637A",
    fontWeight: "600",
  },

  time: {
    fontSize: 13,
    color: "#718096",
  },


  /* SESSION */

  sessionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 17,
  },

  sessionText: {
    marginLeft: 12,
    color: "#52637A",
    fontSize: 14,
  },


  bottomSpace: {
    height: 50,
  },


  /* ERROR */

  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FBFC",
  },

  errorTitle: {
    marginTop: 15,
    fontSize: 22,
    fontWeight: "700",
    color: "#13294B",
  },

  backButton: {
    marginTop: 20,
    backgroundColor: "#4CC9C0",
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 10,
  },

  backButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

});