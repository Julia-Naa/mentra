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

export default function CounsellorStudents({
  onDashboard,
  onAppointments,
  onMessages,
  onAvailability,
  onProfile,
  onSettings,
  onLogout,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const [students] = useState([
    {
      id: 1,
      name: "Ama Owusu",
      programme: "BSc Information Technology",
      year: "Level 300",
      status: "Active",
      lastSession: "Aug 20, 2026",
      nextAppointment: "Today, 10:00 AM",
      sessions: 6,
    },
    {
      id: 2,
      name: "Kwame Mensah",
      programme: "BSc Computer Science",
      year: "Level 200",
      status: "Active",
      lastSession: "Aug 18, 2026",
      nextAppointment: "Today, 12:30 PM",
      sessions: 4,
    },
    {
      id: 3,
      name: "Esi Asante",
      programme: "BSc Psychology",
      year: "Level 400",
      status: "Active",
      lastSession: "Aug 16, 2026",
      nextAppointment: "Today, 3:00 PM",
      sessions: 8,
    },
    {
      id: 4,
      name: "Nana Yaa",
      programme: "BSc Business Administration",
      year: "Level 100",
      status: "Pending",
      lastSession: "Not yet",
      nextAppointment: "Today, 4:30 PM",
      sessions: 0,
    },
    {
      id: 5,
      name: "Adwoa Boateng",
      programme: "BSc Economics",
      year: "Level 300",
      status: "Active",
      lastSession: "Aug 15, 2026",
      nextAppointment: "Tomorrow, 10:30 AM",
      sessions: 5,
    },
    {
      id: 6,
      name: "Daniel Osei",
      programme: "BSc Electrical Engineering",
      year: "Level 400",
      status: "Inactive",
      lastSession: "Jul 28, 2026",
      nextAppointment: "No appointment",
      sessions: 3,
    },
    {
      id: 7,
      name: "Mavis Asare",
      programme: "BSc Political Science",
      year: "Level 200",
      status: "Active",
      lastSession: "Aug 19, 2026",
      nextAppointment: "Wednesday, 11:00 AM",
      sessions: 7,
    },
  ]);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesFilter =
        activeFilter === "All" ||
        student.status === activeFilter;

      const searchText = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(searchText) ||
        student.programme.toLowerCase().includes(searchText) ||
        student.year.toLowerCase().includes(searchText);

      return matchesFilter && matchesSearch;
    });
  }, [students, search, activeFilter]);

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
              onPress={onAppointments}
            />

            <SidebarItem
              icon="people-outline"
              title="Students"
              active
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

      {/* MAIN CONTENT */}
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

        {/* DESKTOP HEADER */}
        {!isMobile && (
          <View style={styles.topBar}>
            <Text style={styles.topBarTitle}>
              Students
            </Text>

            <View style={styles.userInfo}>
              <TouchableOpacity style={styles.notificationButton}>
                <Ionicons
                  name="notifications-outline"
                  size={23}
                  color="#607794"
                />

                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationText}>
                    3
                  </Text>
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
                My Students
              </Text>

              <Text style={styles.pageSubtitle}>
                View and manage students assigned to you.
              </Text>
            </View>

            <View style={styles.studentCount}>
              <Ionicons
                name="people-outline"
                size={18}
                color="#42C4BE"
              />

              <Text style={styles.studentCountText}>
                {students.length} Students
              </Text>
            </View>
          </View>

          {/* SUMMARY */}
          <View
            style={[
              styles.summaryGrid,
              isMobile && styles.summaryGridMobile,
            ]}
          >
            <SummaryCard
              icon="people-outline"
              number={students.length}
              label="Total Students"
            />

            <SummaryCard
              icon="checkmark-circle-outline"
              number={
                students.filter(
                  (student) => student.status === "Active"
                ).length
              }
              label="Active Students"
            />

            <SummaryCard
              icon="hourglass-outline"
              number={
                students.filter(
                  (student) => student.status === "Pending"
                ).length
              }
              label="Pending"
            />

            <SummaryCard
              icon="person-remove-outline"
              number={
                students.filter(
                  (student) => student.status === "Inactive"
                ).length
              }
              label="Inactive"
            />
          </View>

          {/* SEARCH */}
          <View style={styles.searchContainer}>
            <Ionicons
              name="search-outline"
              size={20}
              color="#8A9AAF"
            />

            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search students by name, programme or level..."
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

          {/* FILTERS */}
          <View style={styles.filters}>
            {["All", "Active", "Pending", "Inactive"].map(
              (filter) => (
                <TouchableOpacity
                  key={filter}
                  style={[
                    styles.filterButton,
                    activeFilter === filter &&
                      styles.filterButtonActive,
                  ]}
                  onPress={() => setActiveFilter(filter)}
                >
                  <Text
                    style={[
                      styles.filterText,
                      activeFilter === filter &&
                        styles.filterTextActive,
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </View>

          {/* STUDENT LIST */}
          <View style={styles.studentsCard}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardTitle}>
                  Student List
                </Text>

                <Text style={styles.cardSubtitle}>
                  {filteredStudents.length} student
                  {filteredStudents.length !== 1
                    ? "s"
                    : ""}{" "}
                  found
                </Text>
              </View>
            </View>

            {filteredStudents.length === 0 ? (
              <EmptyState />
            ) : (
              filteredStudents.map((student) => (
                <StudentCard
                  key={student.id}
                  student={student}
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

/* STUDENT CARD */

function StudentCard({ student }) {
  const initials = student.name
    .split(" ")
    .map((name) => name[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <View style={styles.studentCard}>
      <View style={styles.studentAvatar}>
        <Text style={styles.studentInitials}>
          {initials}
        </Text>
      </View>

      <View style={styles.studentMain}>
        <View style={styles.nameRow}>
          <Text style={styles.studentName}>
            {student.name}
          </Text>

          <View
            style={[
              styles.statusBadge,
              student.status === "Active" &&
                styles.activeBadge,
              student.status === "Pending" &&
                styles.pendingBadge,
              student.status === "Inactive" &&
                styles.inactiveBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                student.status === "Active" &&
                  styles.activeText,
                student.status === "Pending" &&
                  styles.pendingText,
                student.status === "Inactive" &&
                  styles.inactiveText,
              ]}
            >
              {student.status}
            </Text>
          </View>
        </View>

        <Text style={styles.programme}>
          {student.programme}
        </Text>

        <View style={styles.studentMeta}>
          <View style={styles.metaItem}>
            <Ionicons
              name="school-outline"
              size={14}
              color="#8192AA"
            />

            <Text style={styles.metaText}>
              {student.year}
            </Text>
          </View>

          <View style={styles.metaItem}>
            <Ionicons
              name="calendar-outline"
              size={14}
              color="#8192AA"
            />

            <Text style={styles.metaText}>
              {student.sessions} sessions
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.sessionInfo}>
        <Text style={styles.sessionLabel}>
          Last Session
        </Text>

        <Text style={styles.sessionValue}>
          {student.lastSession}
        </Text>

        <Text style={styles.sessionLabel}>
          Next Appointment
        </Text>

        <Text
          style={[
            styles.sessionValue,
            student.nextAppointment ===
              "No appointment" &&
              styles.noAppointment,
          ]}
        >
          {student.nextAppointment}
        </Text>
      </View>

      <TouchableOpacity style={styles.viewButton}>
        <Text style={styles.viewButtonText}>
          View
        </Text>

        <Ionicons
          name="chevron-forward"
          size={16}
          color="#42C4BE"
        />
      </TouchableOpacity>
    </View>
  );
}

/* EMPTY STATE */

function EmptyState() {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyIcon}>
        <Ionicons
          name="people-outline"
          size={30}
          color="#42C4BE"
        />
      </View>

      <Text style={styles.emptyTitle}>
        No students found
      </Text>

      <Text style={styles.emptyText}>
        Try changing your search or filter.
      </Text>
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

  studentCount: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#EAF9F7",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 11,
  },

  studentCountText: {
    color: "#42AAA6",
    fontSize: 12,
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

  /* SEARCH */

  searchContainer: {
    height: 50,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 15,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: "#17345F",
    outlineStyle: "none",
  },

  /* FILTERS */

  filters: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 18,
  },

  filterButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 10,
  },

  filterButtonActive: {
    backgroundColor: "#EAF9F7",
    borderColor: "#BFE8E5",
  },

  filterText: {
    fontSize: 12,
    color: "#70819D",
    fontWeight: "600",
  },

  filterTextActive: {
    color: "#42AAA6",
  },

  /* STUDENTS */

  studentsCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 20,
    padding: 25,
  },

  cardHeader: {
    marginBottom: 15,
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

  studentCard: {
    borderTopWidth: 1,
    borderTopColor: "#EDF2F5",
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  studentAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#DDF5F3",
    justifyContent: "center",
    alignItems: "center",
  },

  studentInitials: {
    color: "#329F9B",
    fontSize: 15,
    fontWeight: "700",
  },

  studentMain: {
    flex: 1,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  studentName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#17345F",
  },

  programme: {
    fontSize: 11,
    color: "#526B8C",
    marginTop: 4,
  },

  studentMeta: {
    flexDirection: "row",
    gap: 14,
    marginTop: 7,
  },

  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  metaText: {
    fontSize: 10,
    color: "#8192AA",
  },

  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  activeBadge: {
    backgroundColor: "#EAF8F0",
  },

  pendingBadge: {
    backgroundColor: "#FFF4E6",
  },

  inactiveBadge: {
    backgroundColor: "#F1F3F5",
  },

  statusText: {
    fontSize: 9,
    fontWeight: "700",
  },

  activeText: {
    color: "#35A86C",
  },

  pendingText: {
    color: "#D88A38",
  },

  inactiveText: {
    color: "#8793A1",
  },

  sessionInfo: {
    width: 180,
  },

  sessionLabel: {
    fontSize: 9,
    color: "#9AA8B9",
    marginTop: 2,
  },

  sessionValue: {
    fontSize: 11,
    color: "#526B8C",
    fontWeight: "600",
    marginTop: 2,
    marginBottom: 7,
  },

  noAppointment: {
    color: "#9AA8B9",
    fontWeight: "400",
  },

  viewButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9,
    backgroundColor: "#EAF9F7",
  },

  viewButtonText: {
    fontSize: 11,
    color: "#42AAA6",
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