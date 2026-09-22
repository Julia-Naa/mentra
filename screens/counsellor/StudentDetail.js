import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useUnreadCount } from "../../hooks/useUnreadCount";

function formatDate(iso) {
  return iso ? new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : null;
}

function formatDateTime(iso) {
  return iso
    ? new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
    : null;
}

const STATUS_COLORS = {
  completed: { bg: "#E8F8F5", text: "#20A995" },
  confirmed: { bg: "#EAF0FF", text: "#4169E1" },
  pending: { bg: "#FFF6E5", text: "#D6920A" },
  rejected: { bg: "#FDECEE", text: "#E74C70" },
  cancelled: { bg: "#F1F3F5", text: "#6B7280" },
  expired: { bg: "#F1F3F5", text: "#6B7280" },
};

export default function StudentDetail({
  studentId,
  onBack,
  onDashboard,
  onAppointments,
  onStudents,
  onMessages,
  onAvailability,
  onProfile,
  onSettings,
  onLogout,
  onNotifications,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;
  const { user } = useAuth();
  const unreadCount = useUnreadCount();

  const [student, setStudent] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!studentId) return;
    setLoading(true);
    apiGet(`/students/${studentId}`)
      .then(({ student, appointments }) => {
        setStudent(student);
        setAppointments(appointments);
        setError("");
      })
      .catch((e) => setError(e.message || "Couldn't load this student."))
      .finally(() => setLoading(false));
  }, [studentId]);

  const initials = student?.name
    ? student.name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()
    : "?";

  return (
    <View style={styles.container}>
      {/* SIDEBAR */}
      {!isMobile && (
        <View style={styles.sidebar}>
          <View style={styles.logoContainer}>
            <Image source={require("../../assets/images/mentra-logo.png")} style={styles.logo} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.sidebarContent}>
            <SidebarItem icon="home-outline" title="Dashboard" onPress={onDashboard} />
            <SidebarItem icon="calendar-outline" title="Appointments" onPress={onAppointments} />
            <SidebarItem icon="people-outline" title="Students" active onPress={onStudents} />
            <SidebarItem icon="chatbubble-outline" title="Messages" onPress={onMessages} />
            <SidebarItem icon="time-outline" title="Availability" onPress={onAvailability} />
            <SidebarItem icon="person-outline" title="Profile" onPress={onProfile} />
            <SidebarItem icon="settings-outline" title="Settings" onPress={onSettings} />
            <View style={styles.sidebarSpacer} />
            <SidebarItem icon="log-out-outline" title="Log Out" danger onPress={onLogout} />
          </ScrollView>
        </View>
      )}

      {/* MAIN CONTENT */}
      <View style={styles.mainContent}>
        {!isMobile && (
          <View style={styles.topBar}>
            <TouchableOpacity style={styles.backRow} onPress={onBack}>
              <Ionicons name="arrow-back-outline" size={20} color="#17345F" />
              <Text style={styles.topBarTitle}>Back to Students</Text>
            </TouchableOpacity>

            <View style={styles.userInfo}>
              <TouchableOpacity style={styles.notificationButton} onPress={onNotifications}>
                <Ionicons name="notifications-outline" size={23} color="#607794" />
                {unreadCount > 0 && (
                  <View style={styles.notificationBadge}>
                    <Text style={styles.notificationText}>{unreadCount}</Text>
                  </View>
                )}
              </TouchableOpacity>
              <View style={styles.userAvatar}>
                <Ionicons name="person" size={20} color="#FFFFFF" />
              </View>
              <View>
                <Text style={styles.userName}>{user?.name}</Text>
                <Text style={styles.userRole}>Counsellor</Text>
              </View>
            </View>
          </View>
        )}

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          {isMobile && (
            <TouchableOpacity style={styles.backRow} onPress={onBack}>
              <Ionicons name="arrow-back-outline" size={20} color="#17345F" />
              <Text style={styles.topBarTitle}>Back to Students</Text>
            </TouchableOpacity>
          )}

          {loading && (
            <View style={styles.centerState}>
              <ActivityIndicator size="large" color="#4CC9C0" />
            </View>
          )}

          {!loading && !!error && (
            <View style={styles.centerState}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {!loading && !error && student && (
            <>
              {/* PROFILE HEADER */}
              <View style={styles.profileCard}>
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarText}>{initials}</Text>
                </View>
                <View style={styles.profileInfo}>
                  <Text style={styles.studentName}>{student.name}</Text>
                  <Text style={styles.studentMeta}>{student.email}</Text>
                  {(student.university || student.programme) && (
                    <Text style={styles.studentMeta}>
                      {[student.programme, student.university].filter(Boolean).join(" · ")}
                    </Text>
                  )}
                </View>
                <TouchableOpacity style={styles.messageButton} onPress={onMessages}>
                  <Ionicons name="chatbubble-outline" size={16} color="#FFFFFF" />
                  <Text style={styles.messageButtonText}>Message</Text>
                </TouchableOpacity>
              </View>

              {/* SUMMARY */}
              <View style={[styles.summaryGrid, isMobile && styles.summaryGridMobile]}>
                <SummaryCard icon="checkmark-done-outline" number={student.sessions} label="Completed Sessions" />
                <SummaryCard
                  icon="time-outline"
                  number={formatDate(student.lastSession) || "—"}
                  label="Last Session"
                  small
                />
                <SummaryCard
                  icon="calendar-outline"
                  number={formatDateTime(student.nextAppointment) || "None scheduled"}
                  label="Next Appointment"
                  small
                />
              </View>

              {/* HISTORY */}
              <Text style={styles.sectionTitle}>Session History</Text>

              {appointments.length === 0 ? (
                <View style={styles.emptyState}>
                  <Ionicons name="calendar-outline" size={32} color="#B9C6D6" />
                  <Text style={styles.emptyText}>No appointments with this student yet.</Text>
                </View>
              ) : (
                appointments.map((appt) => {
                  const colors = STATUS_COLORS[appt.status] || STATUS_COLORS.pending;
                  return (
                    <View key={appt.id} style={styles.appointmentRow}>
                      <View style={styles.appointmentLeft}>
                        <Text style={styles.appointmentDate}>{formatDateTime(appt.startTime)}</Text>
                        <Text style={styles.appointmentType}>{appt.sessionType}</Text>
                        {!!appt.reason && <Text style={styles.appointmentReason}>{appt.reason}</Text>}
                      </View>
                      <View style={[styles.statusBadge, { backgroundColor: colors.bg }]}>
                        <Text style={[styles.statusText, { color: colors.text }]}>
                          {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                        </Text>
                      </View>
                    </View>
                  );
                })
              )}
            </>
          )}
        </ScrollView>
      </View>
    </View>
  );
}

function SidebarItem({ icon, title, active, danger, onPress }) {
  return (
    <TouchableOpacity style={[styles.sidebarItem, active && styles.sidebarItemActive]} onPress={onPress}>
      <Ionicons name={icon} size={23} color={danger ? "#EF5350" : active ? "#17345F" : "#70819D"} />
      <Text style={[styles.sidebarText, active && styles.sidebarTextActive, danger && styles.sidebarTextDanger]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

function SummaryCard({ icon, number, label, small }) {
  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryIcon}>
        <Ionicons name={icon} size={20} color="#4CC9C0" />
      </View>
      <Text style={[styles.summaryNumber, small && styles.summaryNumberSmall]}>{number}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "row", backgroundColor: "#F8FCFC" },

  sidebar: { width: 240, backgroundColor: "#FFFFFF", borderRightWidth: 1, borderRightColor: "#EEF2F2" },
  logoContainer: { paddingHorizontal: 24, paddingVertical: 28 },
  logo: { width: 110, height: 40, resizeMode: "contain" },
  sidebarContent: { paddingHorizontal: 14, flexGrow: 1 },
  sidebarSpacer: { flex: 1, minHeight: 20 },
  sidebarItem: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, paddingHorizontal: 12, borderRadius: 10, marginBottom: 4 },
  sidebarItemActive: { backgroundColor: "#EAFBF9" },
  sidebarText: { fontSize: 14.5, color: "#70819D", fontWeight: "500" },
  sidebarTextActive: { color: "#17345F", fontWeight: "700" },
  sidebarTextDanger: { color: "#EF5350" },

  mainContent: { flex: 1 },
  topBar: {
    height: 76,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 32,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF2F2",
    backgroundColor: "#FFFFFF",
  },
  backRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 16 },
  topBarTitle: { fontSize: 15, fontWeight: "700", color: "#17345F" },

  userInfo: { flexDirection: "row", alignItems: "center", gap: 12 },
  notificationButton: { position: "relative" },
  notificationBadge: {
    position: "absolute", top: -4, right: -4, backgroundColor: "#EF5350",
    borderRadius: 9, minWidth: 18, height: 18, alignItems: "center", justifyContent: "center", paddingHorizontal: 4,
  },
  notificationText: { color: "#FFFFFF", fontSize: 10, fontWeight: "700" },
  userAvatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: "#4CC9C0", alignItems: "center", justifyContent: "center" },
  userName: { fontSize: 14, fontWeight: "700", color: "#17345F" },
  userRole: { fontSize: 12, color: "#8192AA" },

  content: { padding: 32, maxWidth: 900 },
  centerState: { paddingVertical: 60, alignItems: "center" },
  errorText: { color: "#DC2626", fontSize: 15 },

  profileCard: {
    flexDirection: "row", alignItems: "center", gap: 18,
    backgroundColor: "#FFFFFF", borderRadius: 16, padding: 22, marginBottom: 24,
    borderWidth: 1, borderColor: "#EEF2F2",
  },
  avatarCircle: { width: 62, height: 62, borderRadius: 31, backgroundColor: "#4CC9C0", alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#FFFFFF", fontSize: 22, fontWeight: "700" },
  profileInfo: { flex: 1, gap: 3 },
  studentName: { fontSize: 19, fontWeight: "700", color: "#17345F" },
  studentMeta: { fontSize: 13.5, color: "#70819D" },
  messageButton: {
    flexDirection: "row", alignItems: "center", gap: 8,
    backgroundColor: "#4CC9C0", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 22,
  },
  messageButtonText: { color: "#FFFFFF", fontSize: 13.5, fontWeight: "700" },

  summaryGrid: { flexDirection: "row", gap: 16, marginBottom: 30 },
  summaryGridMobile: { flexDirection: "column" },
  summaryCard: {
    flex: 1, backgroundColor: "#FFFFFF", borderRadius: 14, padding: 18,
    borderWidth: 1, borderColor: "#EEF2F2",
  },
  summaryIcon: {
    width: 36, height: 36, borderRadius: 10, backgroundColor: "#E8F8F5",
    alignItems: "center", justifyContent: "center", marginBottom: 10,
  },
  summaryNumber: { fontSize: 22, fontWeight: "700", color: "#17345F" },
  summaryNumberSmall: { fontSize: 15 },
  summaryLabel: { fontSize: 12.5, color: "#8192AA", marginTop: 4 },

  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#17345F", marginBottom: 14 },

  emptyState: { alignItems: "center", paddingVertical: 40, gap: 10 },
  emptyText: { color: "#8192AA", fontSize: 14 },

  appointmentRow: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    backgroundColor: "#FFFFFF", borderRadius: 12, padding: 16, marginBottom: 10,
    borderWidth: 1, borderColor: "#EEF2F2",
  },
  appointmentLeft: { flex: 1, gap: 2 },
  appointmentDate: { fontSize: 14, fontWeight: "700", color: "#17345F" },
  appointmentType: { fontSize: 13, color: "#4CC9C0", fontWeight: "600" },
  appointmentReason: { fontSize: 13, color: "#70819D", marginTop: 2 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: "700" },
});
