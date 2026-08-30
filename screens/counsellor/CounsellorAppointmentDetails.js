import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiPatch } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { statusLabel } from "../../utils/appointmentFormat";

export default function CounsellorAppointmentDetails({
  appointment,
  onBack,
  onResponded,
  onMessage,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;
  const { user } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  const respond = async (action) => {
    setSubmitting(true);
    try {
      await apiPatch(`/appointments/${appointment.id}`, { action });
      onResponded({ ...appointment, status: statusLabel(action === "accept" ? "confirmed" : "rejected") });
    } finally {
      setSubmitting(false);
    }
  };

  if (!appointment) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          No appointment selected.
        </Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backButtonText}>
            Go Back
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isPending = appointment.status === "Pending";

  return (
    <View style={styles.container}>

      {/* DESKTOP HEADER */}
      {!isMobile && (
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.backButtonTop}
            onPress={onBack}
          >
            <Ionicons
              name="arrow-back-outline"
              size={22}
              color="#17345F"
            />

            <Text style={styles.backText}>
              Back to Appointments
            </Text>
          </TouchableOpacity>

          <View style={styles.headerRight}>
            <Ionicons
              name="notifications-outline"
              size={23}
              color="#607794"
            />

            <View style={styles.headerAvatar}>
              <Ionicons
                name="person"
                size={19}
                color="#FFFFFF"
              />
            </View>

            <View>
              <Text style={styles.headerName}>
                {user?.name}
              </Text>

              <Text style={styles.headerRole}>
                Counsellor
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* MOBILE HEADER */}
      {isMobile && (
        <View style={styles.mobileHeader}>
          <TouchableOpacity onPress={onBack}>
            <Ionicons
              name="arrow-back-outline"
              size={26}
              color="#17345F"
            />
          </TouchableOpacity>

          <Text style={styles.mobileTitle}>
            Appointment Details
          </Text>

          <View style={{ width: 26 }} />
        </View>
      )}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          isMobile && styles.mobileContent,
        ]}
      >

        {/* PAGE TITLE */}
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>
            Appointment Details
          </Text>

          <View
            style={[
              styles.statusBadge,
              isPending && styles.pendingBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                isPending && styles.pendingText,
              ]}
            >
              {appointment.status}
            </Text>
          </View>
        </View>

        {/* STUDENT CARD */}
        <View style={styles.studentCard}>

          <View style={styles.studentAvatar}>
            <Ionicons
              name="person"
              size={38}
              color="#FFFFFF"
            />
          </View>

          <View style={styles.studentInfo}>
            <Text style={styles.studentName}>
              {appointment.student}
            </Text>

            <Text style={styles.studentRole}>
              Student
            </Text>

            <TouchableOpacity
              style={styles.messageButton}
              onPress={onMessage}
            >
              <Ionicons
                name="chatbubble-outline"
                size={17}
                color="#42C4BE"
              />

              <Text style={styles.messageButtonText}>
                Message Student
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* APPOINTMENT INFORMATION */}
        <View style={styles.detailsCard}>

          <Text style={styles.sectionTitle}>
            Appointment Information
          </Text>

          <DetailRow
            icon="calendar-outline"
            label="Date"
            value={appointment.date}
          />

          <DetailRow
            icon="time-outline"
            label="Time"
            value={appointment.time}
          />

          <DetailRow
            icon="clipboard-outline"
            label="Session Type"
            value={appointment.type}
          />

          <DetailRow
            icon={
              appointment.mode === "Video Session"
                ? "videocam-outline"
                : "location-outline"
            }
            label="Session Mode"
            value={appointment.mode}
          />

          <DetailRow
            icon="checkmark-circle-outline"
            label="Status"
            value={appointment.status}
          />
        </View>

        {/* STUDENT NOTE */}
        <View style={styles.detailsCard}>

          <Text style={styles.sectionTitle}>
            Student's Note
          </Text>

          <View style={styles.noteBox}>
            <Text style={styles.noteText}>
              {appointment.reason ||
                "The student didn't add a note when booking this session."}
            </Text>
          </View>
        </View>

        {/* ACTIONS */}
        {isPending && (
          <View style={styles.actionCard}>

            <Text style={styles.actionTitle}>
              Respond to Appointment Request
            </Text>

            <Text style={styles.actionSubtitle}>
              Choose whether to accept or decline this
              appointment request.
            </Text>

            <View
              style={[
                styles.actionButtons,
                isMobile && styles.actionButtonsMobile,
              ]}
            >
              <TouchableOpacity
                style={styles.acceptButton}
                onPress={() => respond("accept")}
                disabled={submitting}
              >
                <Ionicons
                  name="checkmark"
                  size={19}
                  color="#FFFFFF"
                />

                <Text style={styles.acceptText}>
                  Accept Appointment
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.declineButton}
                onPress={() => respond("reject")}
                disabled={submitting}
              >
                <Ionicons
                  name="close"
                  size={19}
                  color="#EF5350"
                />

                <Text style={styles.declineText}>
                  Decline Appointment
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

      </ScrollView>
    </View>
  );
}

/* DETAIL ROW */

function DetailRow({
  icon,
  label,
  value,
}) {
  return (
    <View style={styles.detailRow}>

      <View style={styles.detailIcon}>
        <Ionicons
          name={icon}
          size={19}
          color="#42C4BE"
        />
      </View>

      <View style={styles.detailTextContainer}>
        <Text style={styles.detailLabel}>
          {label}
        </Text>

        <Text style={styles.detailValue}>
          {value}
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FCFC",
  },

  topBar: {
    height: 90,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E7EEF3",
    paddingHorizontal: 35,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButtonTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  backText: {
    fontSize: 14,
    color: "#17345F",
    fontWeight: "600",
  },

  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  headerAvatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#42C4BE",
    alignItems: "center",
    justifyContent: "center",
  },

  headerName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#17345F",
  },

  headerRole: {
    fontSize: 12,
    color: "#70819D",
    marginTop: 2,
  },

  mobileHeader: {
    height: 70,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E7EEF3",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },

  mobileTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#17345F",
  },

  content: {
    padding: 35,
    paddingBottom: 60,
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
  },

  mobileContent: {
    padding: 18,
    paddingBottom: 50,
  },

  pageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  pageTitle: {
    fontSize: 27,
    fontWeight: "700",
    color: "#17345F",
  },

  statusBadge: {
    backgroundColor: "#EAF8F0",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
  },

  statusText: {
    color: "#35A86C",
    fontSize: 11,
    fontWeight: "700",
  },

  pendingBadge: {
    backgroundColor: "#FFF4E6",
  },

  pendingText: {
    color: "#D88A38",
  },

  studentCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 18,
    padding: 25,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  studentAvatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: "#42C4BE",
    alignItems: "center",
    justifyContent: "center",
  },

  studentInfo: {
    marginLeft: 18,
    flex: 1,
  },

  studentName: {
    fontSize: 21,
    fontWeight: "700",
    color: "#17345F",
  },

  studentRole: {
    fontSize: 13,
    color: "#70819D",
    marginTop: 4,
  },

  messageButton: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 7,
    borderWidth: 1,
    borderColor: "#BFE9E5",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9,
  },

  messageButtonText: {
    color: "#42AAA6",
    fontSize: 11,
    fontWeight: "700",
  },

  detailsCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 18,
    padding: 25,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#17345F",
    marginBottom: 20,
  },

  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    borderTopWidth: 1,
    borderTopColor: "#EEF3F5",
  },

  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: "#EAF9F7",
    alignItems: "center",
    justifyContent: "center",
  },

  detailTextContainer: {
    marginLeft: 13,
  },

  detailLabel: {
    fontSize: 11,
    color: "#8192AA",
  },

  detailValue: {
    fontSize: 14,
    color: "#17345F",
    fontWeight: "600",
    marginTop: 3,
  },

  noteBox: {
    backgroundColor: "#F7FBFB",
    borderRadius: 12,
    padding: 17,
  },

  noteText: {
    fontSize: 13,
    lineHeight: 21,
    color: "#526B8C",
  },

  actionCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 18,
    padding: 25,
  },

  actionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#17345F",
  },

  actionSubtitle: {
    fontSize: 12,
    color: "#8192AA",
    marginTop: 6,
    marginBottom: 20,
  },

  actionButtons: {
    flexDirection: "row",
    gap: 12,
  },

  actionButtonsMobile: {
    flexDirection: "column",
  },

  acceptButton: {
    flex: 1,
    backgroundColor: "#42C4BE",
    borderRadius: 11,
    paddingVertical: 13,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 7,
  },

  acceptText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },

  declineButton: {
    flex: 1,
    backgroundColor: "#FDECEC",
    borderRadius: 11,
    paddingVertical: 13,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 7,
  },

  declineText: {
    color: "#EF5350",
    fontSize: 12,
    fontWeight: "700",
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyText: {
    color: "#70819D",
    marginBottom: 15,
  },

  backButton: {
    backgroundColor: "#42C4BE",
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 10,
  },

  backButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});