import React, { useState, useEffect, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPost } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useUnreadMessageCount } from "../../hooks/useUnreadMessageCount";
import { toStudentView } from "../../utils/appointmentFormat";

export default function BookAppointment({
  therapist,
  onBack,
  onConfirm,
  onDashboard,
  onMessages,
  onResources,
  onMoodTracker,
  onProfile,
  onSettings,
  onLogout,
}) {
  const { user } = useAuth();
  const unreadCount = useUnreadMessageCount();
  const [slots, setSlots] = useState([]);
  const [selectedDateKey, setSelectedDateKey] = useState(null);
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [sessionType, setSessionType] = useState("Video Session");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!therapist?.id) return;
    apiGet(`/availability/slots?therapistId=${therapist.id}`)
      .then(({ slots }) => setSlots(slots))
      .catch(() => {});
  }, [therapist]);

  const dateGroups = useMemo(() => {
    const map = new Map();
    slots.forEach((slot) => {
      const d = new Date(slot.startTime);
      const key = d.toDateString();
      if (!map.has(key)) {
        map.set(key, {
          key,
          day: d.toLocaleDateString(undefined, { weekday: "short" }).toUpperCase(),
          date: String(d.getDate()),
          month: d.toLocaleDateString(undefined, { month: "short" }),
          slots: [],
        });
      }
      map.get(key).slots.push(slot);
    });
    return [...map.values()].slice(0, 7);
  }, [slots]);

  const timesForSelectedDate = useMemo(() => {
    return dateGroups.find((g) => g.key === selectedDateKey)?.slots || [];
  }, [dateGroups, selectedDateKey]);

  const selectedSlot = slots.find((s) => s.id === selectedSlotId);

  const handleConfirm = async () => {
    if (!selectedSlotId) return;
    setSubmitting(true);
    setError("");
    try {
      const { appointment } = await apiPost("/appointments", { slotId: selectedSlotId, sessionType, reason });
      onConfirm(toStudentView(appointment));
    } catch (e) {
      setError(e.message || "That time is no longer available — please pick another.");
    } finally {
      setSubmitting(false);
    }
  };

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

          <TouchableOpacity style={styles.navItem} onPress={onDashboard}>
            <Ionicons
              name="home-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Dashboard
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={onBack}
          >
            <Ionicons
              name="people-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Therapists
            </Text>
          </TouchableOpacity>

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
        showsVerticalScrollIndicator={false}
      >

        {/* TOP BAR */}

        <View style={styles.topBar}>

          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
          >
            <Ionicons
              name="arrow-back"
              size={21}
              color="#52637A"
            />

            <Text style={styles.backText}>
              Back to Therapist
            </Text>
          </TouchableOpacity>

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
                {user?.name}
              </Text>

              <Text style={styles.profileRole}>
                Student
              </Text>
            </View>

          </View>

        </View>


        {/* PAGE TITLE */}

        <View style={styles.titleSection}>

          <Text style={styles.pageTitle}>
            Book an Appointment
          </Text>

          <Text style={styles.pageSubtitle}>
            Choose a convenient time for your counselling session.
          </Text>

        </View>


        {/* THERAPIST SUMMARY */}

        <View style={styles.therapistCard}>

          <View style={styles.therapistPhoto}>

            {therapist?.image ? (
              <Image
                source={therapist.image}
                style={styles.image}
                resizeMode="cover"
              />
            ) : (
              <Ionicons
                name="person"
                size={50}
                color="#4CC9C0"
              />
            )}

          </View>

          <View style={styles.therapistInfo}>

            <View style={styles.nameRow}>

              <Text style={styles.therapistName}>
                {therapist?.name || "Therapist"}
              </Text>

              <Ionicons
                name="checkmark-circle"
                size={20}
                color="#4CC9C0"
              />

            </View>

            <Text style={styles.therapistTitle}>
              {therapist?.title || "Licensed Counsellor"}
            </Text>

            <View style={styles.ratingRow}>

              <Ionicons
                name="star"
                size={16}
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


        {/* DATE */}

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            1. Select a Date
          </Text>

          <View style={styles.dateContainer}>

            {dateGroups.length === 0 && (
              <Text style={styles.noSlotsText}>
                No upcoming availability from this counsellor right now.
              </Text>
            )}

            {dateGroups.map((item) => {

              const isSelected =
                selectedDateKey === item.key;

              return (
                <TouchableOpacity
                  key={item.key}
                  style={[
                    styles.dateCard,
                    isSelected && styles.selectedDate,
                  ]}
                  onPress={() => {
                    setSelectedDateKey(item.key);
                    setSelectedSlotId(null);
                  }}
                >

                  <Text
                    style={[
                      styles.dayText,
                      isSelected && styles.selectedText,
                    ]}
                  >
                    {item.day}
                  </Text>

                  <Text
                    style={[
                      styles.dateText,
                      isSelected && styles.selectedText,
                    ]}
                  >
                    {item.date}
                  </Text>

                  <Text
                    style={[
                      styles.monthText,
                      isSelected && styles.selectedText,
                    ]}
                  >
                    {item.month}
                  </Text>

                </TouchableOpacity>
              );
            })}

          </View>

        </View>


        {/* TIME */}

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            2. Select a Time
          </Text>

          <View style={styles.timeContainer}>

            {selectedDateKey && timesForSelectedDate.length === 0 && (
              <Text style={styles.noSlotsText}>No times left on this day.</Text>
            )}

            {timesForSelectedDate.map((slot) => {

              const isSelected =
                selectedSlotId === slot.id;
              const label = new Date(slot.startTime).toLocaleTimeString(undefined, {
                hour: "numeric",
                minute: "2-digit",
              });

              return (
                <TouchableOpacity
                  key={slot.id}
                  style={[
                    styles.timeButton,
                    isSelected && styles.selectedTime,
                  ]}
                  onPress={() => setSelectedSlotId(slot.id)}
                >

                  <Ionicons
                    name="time-outline"
                    size={17}
                    color={
                      isSelected
                        ? "#FFFFFF"
                        : "#4CC9C0"
                    }
                  />

                  <Text
                    style={[
                      styles.timeText,
                      isSelected && styles.selectedText,
                    ]}
                  >
                    {label}
                  </Text>

                </TouchableOpacity>
              );
            })}

          </View>

        </View>


        {/* SESSION TYPE */}

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            3. Choose Session Type
          </Text>

          <View style={styles.sessionContainer}>

            <TouchableOpacity
              style={[
                styles.sessionCard,
                sessionType === "Video Session" &&
                  styles.selectedSession,
              ]}
              onPress={() =>
                setSessionType("Video Session")
              }
            >

              <View style={styles.sessionIcon}>
                <Ionicons
                  name="videocam-outline"
                  size={26}
                  color="#4CC9C0"
                />
              </View>

              <View>
                <Text style={styles.sessionTitle}>
                  Video Session
                </Text>

                <Text style={styles.sessionDescription}>
                  Meet online through video
                </Text>
              </View>

              <View style={styles.radioOuter}>

                {sessionType === "Video Session" && (
                  <View style={styles.radioInner} />
                )}

              </View>

            </TouchableOpacity>


            <TouchableOpacity
              style={[
                styles.sessionCard,
                sessionType === "Chat Session" &&
                  styles.selectedSession,
              ]}
              onPress={() =>
                setSessionType("Chat Session")
              }
            >

              <View style={styles.sessionIcon}>
                <Ionicons
                  name="chatbubble-outline"
                  size={26}
                  color="#4CC9C0"
                />
              </View>

              <View>
                <Text style={styles.sessionTitle}>
                  Chat Session
                </Text>

                <Text style={styles.sessionDescription}>
                  Communicate through secure chat
                </Text>
              </View>

              <View style={styles.radioOuter}>

                {sessionType === "Chat Session" && (
                  <View style={styles.radioInner} />
                )}

              </View>

            </TouchableOpacity>

          </View>

        </View>


        {/* REASON */}

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            4. What would you like to discuss?
          </Text>

          <Text style={styles.optional}>
            Optional
          </Text>

          <TextInput
            value={reason}
            onChangeText={setReason}
            placeholder="Tell your therapist briefly what you'd like support with..."
            placeholderTextColor="#9AA7B8"
            multiline
            numberOfLines={5}
            style={styles.textArea}
          />

        </View>


        {/* SUMMARY */}

        <View style={styles.summaryCard}>

          <Text style={styles.summaryTitle}>
            Appointment Summary
          </Text>

          <View style={styles.summaryRow}>

            <Ionicons
              name="person-outline"
              size={20}
              color="#4CC9C0"
            />

            <Text style={styles.summaryLabel}>
              Therapist
            </Text>

            <Text style={styles.summaryValue}>
              {therapist?.name || "Not selected"}
            </Text>

          </View>

          <View style={styles.summaryRow}>

            <Ionicons
              name="calendar-outline"
              size={20}
              color="#4CC9C0"
            />

            <Text style={styles.summaryLabel}>
              Date
            </Text>

            <Text style={styles.summaryValue}>
              {selectedSlot
                ? new Date(selectedSlot.startTime).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })
                : "Not selected"}
            </Text>

          </View>

          <View style={styles.summaryRow}>

            <Ionicons
              name="time-outline"
              size={20}
              color="#4CC9C0"
            />

            <Text style={styles.summaryLabel}>
              Time
            </Text>

            <Text style={styles.summaryValue}>
              {selectedSlot
                ? new Date(selectedSlot.startTime).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })
                : "Not selected"}
            </Text>

          </View>

          <View style={styles.summaryRow}>

            <Ionicons
              name="videocam-outline"
              size={20}
              color="#4CC9C0"
            />

            <Text style={styles.summaryLabel}>
              Session
            </Text>

            <Text style={styles.summaryValue}>
              {sessionType}
            </Text>

          </View>


          {!!error && <Text style={styles.errorText}>{error}</Text>}

          <TouchableOpacity
            style={[
              styles.confirmButton,
              (!selectedSlotId || submitting) &&
                styles.disabledButton,
            ]}
            disabled={!selectedSlotId || submitting}
            onPress={handleConfirm}
          >

            {submitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.confirmText}>
                  Confirm Appointment
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={19}
                  color="#FFFFFF"
                />
              </>
            )}

          </TouchableOpacity>

        </View>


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

  backButton: {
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

  titleSection: {
    marginTop: 10,
    marginBottom: 25,
  },

  pageTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: "#13294B",
  },

  pageSubtitle: {
    marginTop: 8,
    fontSize: 16,
    color: "#718096",
  },

  therapistCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E3ECEF",
    padding: 22,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },

  therapistPhoto: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#EAF9F8",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  therapistInfo: {
    marginLeft: 20,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  therapistName: {
    fontSize: 21,
    fontWeight: "700",
    color: "#13294B",
  },

  therapistTitle: {
    marginTop: 5,
    fontSize: 14,
    color: "#718096",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  rating: {
    marginLeft: 5,
    fontWeight: "700",
    color: "#13294B",
  },

  reviews: {
    marginLeft: 5,
    color: "#718096",
    fontSize: 13,
  },

  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E4ECF1",
    padding: 25,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#13294B",
    marginBottom: 20,
  },

  dateContainer: {
    flexDirection: "row",
    gap: 12,
  },

  dateCard: {
    width: 100,
    height: 95,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#DCE6EC",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  selectedDate: {
    backgroundColor: "#4CC9C0",
    borderColor: "#4CC9C0",
  },

  dayText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#8A98A8",
  },

  dateText: {
    fontSize: 27,
    fontWeight: "700",
    color: "#13294B",
    marginVertical: 2,
  },

  monthText: {
    fontSize: 12,
    color: "#718096",
  },

  selectedText: {
    color: "#FFFFFF",
  },

  timeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },

  timeButton: {
    width: 145,
    height: 48,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#DCE6EC",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    backgroundColor: "#FFFFFF",
  },

  selectedTime: {
    backgroundColor: "#4CC9C0",
    borderColor: "#4CC9C0",
  },

  timeText: {
    color: "#52637A",
    fontSize: 14,
    fontWeight: "600",
  },

  sessionContainer: {
    flexDirection: "row",
    gap: 15,
  },

  sessionCard: {
    flex: 1,
    minHeight: 100,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#DCE6EC",
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
  },

  selectedSession: {
    borderColor: "#4CC9C0",
    backgroundColor: "#F0FAF8",
  },

  sessionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#EAF9F8",
    justifyContent: "center",
    alignItems: "center",
  },

  sessionTitle: {
    marginLeft: 13,
    fontSize: 15,
    fontWeight: "700",
    color: "#13294B",
  },

  sessionDescription: {
    marginLeft: 13,
    marginTop: 5,
    color: "#718096",
    fontSize: 12,
  },

  radioOuter: {
    marginLeft: "auto",
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#4CC9C0",
    justifyContent: "center",
    alignItems: "center",
  },

  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#4CC9C0",
  },

  optional: {
    position: "absolute",
    right: 25,
    top: 28,
    color: "#9AA7B8",
    fontSize: 13,
  },

  textArea: {
    minHeight: 120,
    borderWidth: 1,
    borderColor: "#DCE6EC",
    borderRadius: 12,
    padding: 15,
    fontSize: 14,
    color: "#13294B",
    textAlignVertical: "top",
    outlineStyle: "none",
  },

  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#DCE6EC",
    padding: 25,
    marginTop: 5,
  },

  summaryTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: "#13294B",
    marginBottom: 20,
  },

  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF2F4",
  },

  summaryLabel: {
    marginLeft: 12,
    width: 100,
    color: "#718096",
    fontSize: 14,
  },

  summaryValue: {
    flex: 1,
    color: "#13294B",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "right",
  },

  confirmButton: {
    marginTop: 25,
    height: 52,
    borderRadius: 12,
    backgroundColor: "#4CC9C0",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  disabledButton: {
    backgroundColor: "#B8DCD9",
  },

  noSlotsText: {
    color: "#9AA7B8",
    fontSize: 13,
  },

  errorText: {
    color: "#E45B5B",
    fontSize: 13,
    marginBottom: 12,
    textAlign: "center",
  },

  confirmText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  bottomSpace: {
    height: 50,
  },

});