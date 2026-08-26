import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CounsellorAppointments({
  onDashboard,
  onStudents,
  onMessages,
  onAvailability,
  onProfile,
  onSettings,
  onLogout,
  onViewDetails,
  onNotifications,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [activeTab, setActiveTab] = useState("Today");
  const [search, setSearch] = useState("");

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      student: "Ama Owusu",
      time: "10:00 AM",
      date: "Today",
      type: "Individual Counselling",
      mode: "Video Session",
      status: "Confirmed",
    },
    {
      id: 2,
      student: "Kwame Mensah",
      time: "12:30 PM",
      date: "Today",
      type: "Follow-up Session",
      mode: "Video Session",
      status: "Confirmed",
    },
    {
      id: 3,
      student: "Esi Asante",
      time: "3:00 PM",
      date: "Today",
      type: "Individual Counselling",
      mode: "In Person",
      status: "Confirmed",
    },
    {
      id: 4,
      student: "Nana Yaa",
      time: "4:30 PM",
      date: "Today",
      type: "Academic Support",
      mode: "Video Session",
      status: "Pending",
    },
    {
      id: 5,
      student: "Adwoa Boateng",
      time: "10:30 AM",
      date: "Tomorrow",
      type: "Individual Counselling",
      mode: "Video Session",
      status: "Confirmed",
    },
    {
      id: 6,
      student: "Daniel Osei",
      time: "2:00 PM",
      date: "Tomorrow",
      type: "Stress Management",
      mode: "In Person",
      status: "Confirmed",
    },
    {
      id: 7,
      student: "Mavis Asare",
      time: "11:00 AM",
      date: "Wednesday",
      type: "Follow-up Session",
      mode: "Video Session",
      status: "Confirmed",
    },
  ]);

  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment) => {
      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Today" && appointment.date === "Today") ||
        (activeTab === "Upcoming" && appointment.date !== "Today") ||
        (activeTab === "Pending" && appointment.status === "Pending");

      const matchesSearch = appointment.student
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [appointments, activeTab, search]);

  const updateStatus = (id, status) => {
    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === id
          ? { ...appointment, status }
          : appointment
      )
    );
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
              onPress={onDashboard}
            />

            <SidebarItem
              icon="calendar-outline"
              title="Appointments"
              active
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
      <View style={styles.mainContent}>
        {/* MOBILE HEADER */}
        {isMobile && (
          <View style={styles.mobileHeader}>
            <TouchableOpacity onPress={onDashboard}>
              <Ionicons
                name="arrow-back-outline"
                size={25}
                color="#17345F"
              />
            </TouchableOpacity>

            <Text style={styles.mobileLogo}>mentra</Text>

            <View style={styles.mobileAvatar}>
              <Ionicons
                name="person"
                size={18}
                color="#FFFFFF"
              />
            </View>
          </View>
        )}

        {/* TOP BAR */}
        {!isMobile && (
          <View style={styles.topBar}>
            <Text style={styles.topBarTitle}>
              Appointments
            </Text>

            <View style={styles.userInfo}>
              <TouchableOpacity style={styles.notificationButton}
              onPress={() => onNotifications()}>
                <Ionicons
                  name="notifications-outline"
                  size={23}
                  color="#607794"
                />

                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationText}>3</Text>
                </View>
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
                  Dr. Sarah Mensah
                </Text>

                <Text style={styles.userRole}>
                  Counsellor
                </Text>
              </View>
            </View>
          </View>
        )}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            isMobile && styles.mobileContent,
          ]}
        >
          {/* PAGE HEADER */}
          <View style={styles.pageHeader}>
            <View>
              <Text style={styles.pageTitle}>
                Your Appointments
              </Text>

              <Text style={styles.pageSubtitle}>
                Manage your counselling sessions and student requests.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.availabilityButton}
              onPress={onAvailability}
            >
              <Ionicons
                name="time-outline"
                size={18}
                color="#FFFFFF"
              />

              <Text style={styles.availabilityButtonText}>
                Manage Availability
              </Text>
            </TouchableOpacity>
          </View>

          {/* SUMMARY CARDS */}
          <View
            style={[
              styles.summaryGrid,
              isMobile && styles.summaryGridMobile,
            ]}
          >
            <SummaryCard
              icon="calendar-outline"
              number="4"
              label="Today's Sessions"
            />

            <SummaryCard
              icon="time-outline"
              number="4"
              label="Upcoming"
            />

            <SummaryCard
              icon="hourglass-outline"
              number="1"
              label="Pending"
            />

            <SummaryCard
              icon="checkmark-circle-outline"
              number="18"
              label="Completed"
            />
          </View>

          {/* SEARCH + FILTER */}
          <View
            style={[
              styles.filterRow,
              isMobile && styles.filterRowMobile,
            ]}
          >
            <View style={styles.searchContainer}>
              <Ionicons
                name="search-outline"
                size={19}
                color="#8A9AAF"
              />

              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search student..."
                placeholderTextColor="#9AA8B9"
                style={styles.searchInput}
              />

              {search.length > 0 && (
                <TouchableOpacity
                  onPress={() => setSearch("")}
                >
                  <Ionicons
                    name="close-circle"
                    size={19}
                    color="#9AA8B9"
                  />
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.tabs}>
              {["Today", "Upcoming", "Pending", "All"].map(
                (tab) => (
                  <TouchableOpacity
                    key={tab}
                    style={[
                      styles.tab,
                      activeTab === tab && styles.activeTab,
                    ]}
                    onPress={() => setActiveTab(tab)}
                  >
                    <Text
                      style={[
                        styles.tabText,
                        activeTab === tab &&
                          styles.activeTabText,
                      ]}
                    >
                      {tab}
                    </Text>
                  </TouchableOpacity>
                )
              )}
            </View>
          </View>

          {/* APPOINTMENTS */}
          <View style={styles.appointmentsCard}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>
                  {activeTab === "Today"
                    ? "Today's Appointments"
                    : `${activeTab} Appointments`}
                </Text>

                <Text style={styles.cardSubtitle}>
                  {filteredAppointments.length} session
                  {filteredAppointments.length !== 1
                    ? "s"
                    : ""}{" "}
                  found
                </Text>
              </View>
            </View>

            {filteredAppointments.length === 0 ? (
              <EmptyState />
            ) : (
              filteredAppointments.map((appointment) => (
                <AppointmentItem
                 key={appointment.id}
                 appointment={appointment}
                 onViewDetails={() => onViewDetails(appointment)}
                 onAccept={() =>
                 updateStatus(
                  appointment.id,
                 "Confirmed"
             )
            }
                 onDecline={() =>
                updateStatus(
                appointment.id,
                "Declined"
          )
               }
/>
              ))
            )}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

/* SUMMARY CARD */

function SummaryCard({ icon, number, label }) {
  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryIcon}>
        <Ionicons
          name={icon}
          size={21}
          color="#42C4BE"
        />
      </View>

      <View>
        <Text style={styles.summaryNumber}>
          {number}
        </Text>

        <Text style={styles.summaryLabel}>
          {label}
        </Text>
      </View>
    </View>
  );
}

/* APPOINTMENT ITEM */

function AppointmentItem({
  appointment,
  onAccept,
  onDecline,
  onViewDetails,
}) {
  const isPending = appointment.status === "Pending";
  const isDeclined = appointment.status === "Declined";

  return (
    <View style={styles.appointmentItem}>
      <TouchableOpacity
  style={styles.appointmentClickable}
  onPress={onViewDetails}
  activeOpacity={0.7}
>
  <View style={styles.appointmentTime}>
    <Text style={styles.timeText}>
      {appointment.time}
    </Text>

    <Text style={styles.dateText}>
      {appointment.date}
    </Text>
  </View>

  <View style={styles.verticalLine} />

  <View style={styles.appointmentAvatar}>
    <Ionicons
      name="person"
      size={19}
      color="#FFFFFF"
    />
  </View>

  <View style={styles.appointmentDetails}>
    <Text style={styles.appointmentStudent}>
      {appointment.student}
    </Text>

    <Text style={styles.appointmentType}>
      {appointment.type}
    </Text>

    <View style={styles.modeRow}>
      <Ionicons
        name={
          appointment.mode === "Video Session"
            ? "videocam-outline"
            : "location-outline"
        }
        size={13}
        color="#8192AA"
      />

      <Text style={styles.modeText}>
        {appointment.mode}
      </Text>
    </View>
  </View>
</TouchableOpacity>


      <View style={styles.appointmentActions}>
        <View
          style={[
            styles.statusBadge,
            isPending && styles.pendingBadge,
            isDeclined && styles.declinedBadge,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              isPending && styles.pendingText,
              isDeclined && styles.declinedText,
            ]}
          >
            {appointment.status}
          </Text>
        </View>

        {isPending && (
          <View style={styles.requestActions}>
            <TouchableOpacity
              style={styles.acceptButton}
              onPress={onAccept}
            >
              <Ionicons
                name="checkmark"
                size={17}
                color="#FFFFFF"
              />

              <Text style={styles.acceptText}>
                Accept
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.declineButton}
              onPress={onDecline}
            >
              <Ionicons
                name="close"
                size={17}
                color="#EF5350"
              />

              <Text style={styles.declineText}>
                Decline
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

/* EMPTY STATE */

function EmptyState() {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyIcon}>
        <Ionicons
          name="calendar-outline"
          size={30}
          color="#42C4BE"
        />
      </View>

      <Text style={styles.emptyTitle}>
        No appointments found
      </Text>

      <Text style={styles.emptyText}>
        There are no appointments matching your current filter.
      </Text>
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

  topBar: {
    height: 90,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 35,
    borderBottomWidth: 1,
    borderBottomColor: "#E7EEF3",
  },

  topBarTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#17345F",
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
    marginTop: 2,
  },

  /* CONTENT */

  content: {
    padding: 35,
    paddingBottom: 60,
  },

  mobileContent: {
    paddingTop: 88,
    paddingHorizontal: 18,
  },

  pageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
    gap: 20,
  },

  pageTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#17345F",
  },

  pageSubtitle: {
    fontSize: 14,
    color: "#70819D",
    marginTop: 7,
  },

  availabilityButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#42C4BE",
    paddingHorizontal: 17,
    paddingVertical: 12,
    borderRadius: 12,
  },

  availabilityButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  /* SUMMARY */

  summaryGrid: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 25,
  },

  summaryGridMobile: {
    flexDirection: "column",
  },

  summaryCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 17,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },

  summaryIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: "#EAF9F7",
    justifyContent: "center",
    alignItems: "center",
  },

  summaryNumber: {
    fontSize: 23,
    fontWeight: "700",
    color: "#17345F",
  },

  summaryLabel: {
    fontSize: 11,
    color: "#8192AA",
    marginTop: 2,
  },

  /* FILTER */

  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
    gap: 20,
  },

  filterRowMobile: {
    flexDirection: "column",
    alignItems: "stretch",
  },

  searchContainer: {
    height: 48,
    width: 270,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },

  searchInput: {
    flex: 1,
    marginLeft: 9,
    fontSize: 13,
    color: "#17345F",
    outlineStyle: "none",
  },

  tabs: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 12,
    padding: 4,
  },

  tab: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 9,
  },

  activeTab: {
    backgroundColor: "#EAF9F7",
  },

  tabText: {
    fontSize: 12,
    color: "#70819D",
    fontWeight: "600",
  },

  activeTabText: {
    color: "#42AAA6",
  },

  /* APPOINTMENTS */

  appointmentsCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 20,
    padding: 25,
  },

  cardHeader: {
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

  appointmentItem: {
    minHeight: 100,
    borderTopWidth: 1,
    borderTopColor: "#EDF2F5",
    paddingVertical: 17,
    flexDirection: "row",
    alignItems: "center",
  },

  appointmentTime: {
    width: 82,
  },

  timeText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#17345F",
  },

  dateText: {
    fontSize: 10,
    color: "#8192AA",
    marginTop: 4,
  },

  verticalLine: {
    height: 50,
    width: 2,
    backgroundColor: "#DDE8EC",
    marginRight: 15,
  },

  appointmentAvatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#42C4BE",
    justifyContent: "center",
    alignItems: "center",
  },

  appointmentDetails: {
    flex: 1,
    marginLeft: 13,
  },

  appointmentStudent: {
    fontSize: 14,
    fontWeight: "700",
    color: "#17345F",
  },

  appointmentType: {
    fontSize: 11,
    color: "#526B8C",
    marginTop: 4,
  },

  modeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    gap: 4,
  },

  modeText: {
    fontSize: 10,
    color: "#8192AA",
  },

  appointmentActions: {
    alignItems: "flex-end",
    gap: 9,
  },

  statusBadge: {
    backgroundColor: "#EAF8F0",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9,
  },

  statusText: {
    color: "#35A86C",
    fontSize: 10,
    fontWeight: "700",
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
    color: "#EF5350",
  },

  requestActions: {
    flexDirection: "row",
    gap: 7,
  },

  acceptButton: {
    backgroundColor: "#42C4BE",
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  acceptText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },

  declineButton: {
    backgroundColor: "#FDECEC",
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  declineText: {
    color: "#EF5350",
    fontSize: 10,
    fontWeight: "700",
  },

  /* EMPTY */

  emptyState: {
    alignItems: "center",
    paddingVertical: 55,
  },

  emptyIcon: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: "#EAF9F7",
    justifyContent: "center",
    alignItems: "center",
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#17345F",
    marginTop: 14,
  },

  emptyText: {
    fontSize: 12,
    color: "#8192AA",
    marginTop: 6,
    textAlign: "center",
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

appointmentClickable: {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
},

});