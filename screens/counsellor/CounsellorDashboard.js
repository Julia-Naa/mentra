import React, { useEffect, useMemo, useState, useCallback } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPatch } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useUnreadCount } from "../../hooks/useUnreadCount";
import { toCounsellorView } from "../../utils/appointmentFormat";

export default function CounsellorDashboard({
  onAppointments,
  onStudents,
  onMessages,
  onAvailability,
  onProfile,
  onSettings,
  onLogout,
  onNotifications,
  onViewDetails,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;
  const { user } = useAuth();
  const unreadCount = useUnreadCount();
  const [appointments, setAppointments] = useState([]);
  const [studentCount, setStudentCount] = useState(0);

  const loadAppointments = useCallback(() => {
    apiGet("/appointments?when=all")
      .then(({ appointments }) => setAppointments(appointments.map(toCounsellorView)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    loadAppointments();
    apiGet("/students").then(({ students }) => setStudentCount(students.length)).catch(() => {});
  }, [loadAppointments]);

  const stats = useMemo(() => {
    const now = new Date();
    const today = appointments.filter(
      (a) => a.date === "Today" && a.rawStatus !== "cancelled" && a.rawStatus !== "rejected"
    ).length;
    const upcoming = appointments.filter(
      (a) => ["pending", "confirmed"].includes(a.rawStatus) && new Date(a.startTime) > now
    ).length;
    const pending = appointments.filter((a) => a.rawStatus === "pending");
    return { today, upcoming, pending };
  }, [appointments]);

  const todaysSchedule = useMemo(
    () => appointments.filter((a) => a.date === "Today" && a.rawStatus !== "cancelled" && a.rawStatus !== "rejected"),
    [appointments]
  );

  const handleAccept = async (id) => {
    await apiPatch(`/appointments/${id}`, { action: "accept" });
    loadAppointments();
  };

  const handleDecline = async (id) => {
    await apiPatch(`/appointments/${id}`, { action: "reject" });
    loadAppointments();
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
            />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.sidebarContent}
          >
            <SidebarItem
              icon="home-outline"
              title="Dashboard"
              active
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
              onPress={onAvailability}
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

      {/* MAIN */}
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

        {/* DESKTOP HEADER */}
        {!isMobile && (
          <View style={styles.topBar}>

            <View />

            <View style={styles.userInfo}>

              <TouchableOpacity
                style={styles.notificationButton}
                onPress={() => onNotifications()}
              >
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
                  Counsellor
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

        {/* CONTENT */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            isMobile && styles.mobileContent,
          ]}
        >

          {/* GREETING */}
          <View style={styles.greetingSection}>

            <View>
              <Text style={styles.greeting}>
                Good morning, {user?.name?.split(" ")[0]} 👋
              </Text>

              <Text style={styles.subtitle}>
                Here's what's happening with your students today.
              </Text>
            </View>

            <View style={styles.dateCard}>

              <Ionicons
                name="calendar-outline"
                size={20}
                color="#42C4BE"
              />

              <Text style={styles.dateText}>
                {new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
              </Text>

            </View>

          </View>

          {/* STATISTICS */}
          <View
            style={[
              styles.statsGrid,
              isMobile && styles.statsGridMobile,
            ]}
          >

            <StatCard
              icon="calendar-outline"
              number={String(stats.today)}
              label="Today's Sessions"
              description="Scheduled today"
            />

            <StatCard
              icon="time-outline"
              number={String(stats.upcoming)}
              label="Upcoming"
              description="Confirmed or pending"
            />

            <StatCard
              icon="people-outline"
              number={String(studentCount)}
              label="Students"
              description="With any appointment history"
            />

            <StatCard
              icon="person-add-outline"
              number={String(stats.pending.length)}
              label="Pending Requests"
              description="Need your attention"
              highlight={stats.pending.length > 0}
            />

          </View>

          {/* MAIN GRID */}
          <View
            style={[
              styles.mainGrid,
              isMobile && styles.mainGridMobile,
            ]}
          >

            {/* TODAY'S SCHEDULE */}
            <View style={styles.scheduleCard}>

              <View style={styles.cardHeader}>

                <View>
                  <Text style={styles.cardTitle}>
                    Today's Schedule
                  </Text>

                  <Text style={styles.cardSubtitle}>
                    Your upcoming counselling sessions
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={onAppointments}
                >
                  <Text style={styles.viewAll}>
                    View all
                  </Text>
                </TouchableOpacity>

              </View>

              {todaysSchedule.length === 0 ? (
                <Text style={styles.cardSubtitle}>No sessions scheduled for today.</Text>
              ) : (
                todaysSchedule.map((appt) => (
                  <ScheduleItem
                    key={appt.id}
                    time={appt.time}
                    student={appt.student}
                    type={appt.type}
                    status={appt.status}
                  />
                ))
              )}

            </View>

            {/* REQUESTS */}
            <View style={styles.requestsCard}>

              <View style={styles.cardHeader}>

                <View>
                  <Text style={styles.cardTitle}>
                    Student Requests
                  </Text>

                  <Text style={styles.cardSubtitle}>
                    New counselling requests
                  </Text>
                </View>

                <View style={styles.requestBadge}>
                  <Text style={styles.requestBadgeText}>
                    {stats.pending.length} New
                  </Text>
                </View>

              </View>

              {stats.pending.length === 0 ? (
                <Text style={styles.cardSubtitle}>No pending requests right now.</Text>
              ) : (
                stats.pending.slice(0, 3).map((appt) => (
                  <RequestItem
                    key={appt.id}
                    name={appt.student}
                    issue={appt.type}
                    onAccept={() => handleAccept(appt.id)}
                    onDecline={() => handleDecline(appt.id)}
                  />
                ))
              )}

              <TouchableOpacity
                style={styles.requestsButton}
                onPress={onStudents}
              >
                <Text style={styles.requestsButtonText}>
                  View All Requests
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={17}
                  color="#42C4BE"
                />
              </TouchableOpacity>

            </View>

          </View>

          {/* QUICK ACTIONS */}
          <View style={styles.quickActionsCard}>

            <View style={styles.cardHeader}>

              <View>
                <Text style={styles.cardTitle}>
                  Quick Actions
                </Text>

                <Text style={styles.cardSubtitle}>
                  Manage your counselling activities
                </Text>
              </View>

            </View>

            <View
              style={[
                styles.actionsGrid,
                isMobile && styles.actionsGridMobile,
              ]}
            >

              <QuickAction
                icon="calendar-outline"
                title="Appointments"
                description="Manage your sessions"
                onPress={onAppointments}
              />

              <QuickAction
                icon="people-outline"
                title="Students"
                description="View your students"
                onPress={onStudents}
              />

              <QuickAction
                icon="chatbubble-outline"
                title="Messages"
                description="Check your messages"
                onPress={onMessages}
              />

              <QuickAction
                icon="time-outline"
                title="Availability"
                description="Manage your schedule"
                onPress={onAvailability}
              />

            </View>

          </View>

          {/* RECENT ACTIVITY */}
          <View style={styles.activityCard}>

            <View style={styles.cardHeader}>

              <View>
                <Text style={styles.cardTitle}>
                  Recent Activity
                </Text>

                <Text style={styles.cardSubtitle}>
                  Recent updates from your students
                </Text>
              </View>

            </View>

            <ActivityItem
              icon="calendar"
              text="Ama Owusu booked a counselling session"
              time="10 minutes ago"
            />

            <ActivityItem
              icon="chatbubble"
              text="Kwame Mensah sent you a message"
              time="35 minutes ago"
            />

            <ActivityItem
              icon="checkmark-circle"
              text="You completed a session with Esi Asante"
              time="2 hours ago"
            />

          </View>

        </ScrollView>

      </View>
    </View>
  );
}


/* STAT CARD */

function StatCard({
  icon,
  number,
  label,
  description,
  highlight,
}) {
  return (
    <View
      style={[
        styles.statCard,
        highlight && styles.statCardHighlight,
      ]}
    >

      <View style={styles.statTop}>

        <View style={styles.statIcon}>
          <Ionicons
            name={icon}
            size={22}
            color="#42C4BE"
          />
        </View>

        {highlight && (
          <View style={styles.newBadge}>
            <Text style={styles.newBadgeText}>
              New
            </Text>
          </View>
        )}

      </View>

      <Text style={styles.statNumber}>
        {number}
      </Text>

      <Text style={styles.statLabel}>
        {label}
      </Text>

      <Text style={styles.statDescription}>
        {description}
      </Text>

    </View>
  );
}


/* SCHEDULE ITEM */

function ScheduleItem({
  time,
  student,
  type,
  status,
}) {
  return (
    <View style={styles.scheduleItem}>

      <View style={styles.timeContainer}>
        <Text style={styles.scheduleTime}>
          {time}
        </Text>
      </View>

      <View style={styles.scheduleLine} />

      <View style={styles.studentAvatar}>
        <Ionicons
          name="person"
          size={17}
          color="#FFFFFF"
        />
      </View>

      <View style={styles.scheduleInfo}>

        <Text style={styles.studentName}>
          {student}
        </Text>

        <Text style={styles.sessionType}>
          {type}
        </Text>

      </View>

      <View
        style={[
          styles.statusBadge,
          status === "Pending" &&
            styles.pendingBadge,
        ]}
      >
        <Text
          style={[
            styles.statusText,
            status === "Pending" &&
              styles.pendingText,
          ]}
        >
          {status}
        </Text>
      </View>

    </View>
  );
}


/* REQUEST */

function RequestItem({
  name,
  issue,
  onAccept,
  onDecline,
}) {
  return (
    <View style={styles.requestItem}>

      <View style={styles.requestAvatar}>
        <Ionicons
          name="person"
          size={17}
          color="#FFFFFF"
        />
      </View>

      <View style={styles.requestInfo}>

        <Text style={styles.requestName}>
          {name}
        </Text>

        <Text style={styles.requestIssue}>
          {issue}
        </Text>

      </View>

      <TouchableOpacity style={styles.acceptButton} onPress={onAccept}>
        <Ionicons
          name="checkmark"
          size={17}
          color="#FFFFFF"
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.declineButton} onPress={onDecline}>
        <Ionicons
          name="close"
          size={17}
          color="#EF5350"
        />
      </TouchableOpacity>

    </View>
  );
}


/* QUICK ACTION */

function QuickAction({
  icon,
  title,
  description,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.quickAction}
      onPress={onPress}
    >

      <View style={styles.quickActionIcon}>
        <Ionicons
          name={icon}
          size={23}
          color="#42C4BE"
        />
      </View>

      <View style={styles.quickActionText}>

        <Text style={styles.quickActionTitle}>
          {title}
        </Text>

        <Text style={styles.quickActionDescription}>
          {description}
        </Text>

      </View>

      <Ionicons
        name="chevron-forward"
        size={18}
        color="#9AA8B9"
      />

    </TouchableOpacity>
  );
}


/* ACTIVITY */

function ActivityItem({
  icon,
  text,
  time,
}) {
  return (
    <View style={styles.activityItem}>

      <View style={styles.activityIcon}>
        <Ionicons
          name={icon}
          size={18}
          color="#42C4BE"
        />
      </View>

      <View style={styles.activityContent}>

        <Text style={styles.activityText}>
          {text}
        </Text>

        <Text style={styles.activityTime}>
          {time}
        </Text>

      </View>

    </View>
  );
}


/* SIDEBAR */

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

  greetingSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
    gap: 20,
  },

  greeting: {
    fontSize: 28,
    fontWeight: "700",
    color: "#17345F",
  },

  subtitle: {
    fontSize: 15,
    color: "#70819D",
    marginTop: 7,
  },

  dateCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },

  dateText: {
    fontSize: 13,
    color: "#526B8C",
    fontWeight: "600",
  },

  /* STATS */

  statsGrid: {
    flexDirection: "row",
    gap: 18,
    marginBottom: 25,
  },

  statsGridMobile: {
    flexDirection: "column",
  },

  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 18,
    padding: 20,
    minHeight: 155,
  },

  statCardHighlight: {
    borderColor: "#A6E7E2",
  },

  statTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  statIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: "#EAF9F7",
    justifyContent: "center",
    alignItems: "center",
  },

  newBadge: {
    backgroundColor: "#FFF2E8",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },

  newBadgeText: {
    color: "#E88B42",
    fontSize: 10,
    fontWeight: "700",
  },

  statNumber: {
    fontSize: 28,
    fontWeight: "700",
    color: "#17345F",
    marginTop: 14,
  },

  statLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#526B8C",
    marginTop: 2,
  },

  statDescription: {
    fontSize: 11,
    color: "#91A0B7",
    marginTop: 5,
  },

  /* MAIN GRID */

  mainGrid: {
    flexDirection: "row",
    gap: 22,
    marginBottom: 22,
  },

  mainGridMobile: {
    flexDirection: "column",
  },

  scheduleCard: {
    flex: 1.5,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 20,
    padding: 25,
  },

  requestsCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 20,
    padding: 25,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#17345F",
  },

  cardSubtitle: {
    fontSize: 12,
    color: "#8192AA",
    marginTop: 4,
  },

  viewAll: {
    color: "#42C4BE",
    fontSize: 13,
    fontWeight: "700",
  },

  /* SCHEDULE */

  scheduleItem: {
    minHeight: 72,
    borderTopWidth: 1,
    borderTopColor: "#EDF2F5",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },

  timeContainer: {
    width: 72,
  },

  scheduleTime: {
    fontSize: 12,
    color: "#526B8C",
    fontWeight: "700",
  },

  scheduleLine: {
    width: 2,
    height: 35,
    backgroundColor: "#DCE8ED",
    marginRight: 12,
  },

  studentAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#42C4BE",
    justifyContent: "center",
    alignItems: "center",
  },

  scheduleInfo: {
    flex: 1,
    marginLeft: 12,
  },

  studentName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#17345F",
  },

  sessionType: {
    fontSize: 11,
    color: "#8192AA",
    marginTop: 3,
  },

  statusBadge: {
    backgroundColor: "#EAF8F0",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 9,
  },

  statusText: {
    color: "#35A86C",
    fontSize: 9,
    fontWeight: "700",
  },

  pendingBadge: {
    backgroundColor: "#FFF5E8",
  },

  pendingText: {
    color: "#D88A38",
  },

  /* REQUESTS */

  requestBadge: {
    backgroundColor: "#EAF9F7",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
  },

  requestBadgeText: {
    color: "#42AAA6",
    fontSize: 10,
    fontWeight: "700",
  },

  requestItem: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#EDF2F5",
    paddingVertical: 13,
  },

  requestAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#7466E8",
    justifyContent: "center",
    alignItems: "center",
  },

  requestInfo: {
    flex: 1,
    marginLeft: 11,
  },

  requestName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#17345F",
  },

  requestIssue: {
    fontSize: 11,
    color: "#8192AA",
    marginTop: 3,
  },

  acceptButton: {
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: "#42C4BE",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 5,
  },

  declineButton: {
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: "#FDECEC",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 5,
  },

  requestsButton: {
    borderTopWidth: 1,
    borderTopColor: "#EDF2F5",
    marginTop: 5,
    paddingTop: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
  },

  requestsButtonText: {
    color: "#42C4BE",
    fontSize: 13,
    fontWeight: "700",
  },

  /* QUICK ACTIONS */

  quickActionsCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 20,
    padding: 25,
    marginBottom: 22,
  },

  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },

  actionsGridMobile: {
    flexDirection: "column",
  },

  quickAction: {
    flex: 1,
    minWidth: 210,
    borderWidth: 1,
    borderColor: "#E7EEF3",
    borderRadius: 15,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
  },

  quickActionIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: "#EAF9F7",
    justifyContent: "center",
    alignItems: "center",
  },

  quickActionText: {
    flex: 1,
    marginLeft: 12,
  },

  quickActionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#17345F",
  },

  quickActionDescription: {
    fontSize: 10,
    color: "#8192AA",
    marginTop: 3,
  },

  /* ACTIVITY */

  activityCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 20,
    padding: 25,
  },

  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#EDF2F5",
    paddingVertical: 13,
  },

  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#EAF9F7",
    justifyContent: "center",
    alignItems: "center",
  },

  activityContent: {
    marginLeft: 12,
  },

  activityText: {
    fontSize: 13,
    color: "#526B8C",
  },

  activityTime: {
    fontSize: 10,
    color: "#9AA8B9",
    marginTop: 4,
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