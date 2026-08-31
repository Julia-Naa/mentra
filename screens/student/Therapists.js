import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useUnreadCount } from "../../hooks/useUnreadCount";
import { useUnreadMessageCount } from "../../hooks/useUnreadMessageCount";

export default function Therapists({
  initialSearch,
  onDashboard,
  onAppointments,
  onMessages,
  onResources,
  onMoodTracker,
  onProfile,
  onLogout,
  onViewProfile,
  onBookAppointment,
  onSettings,
  onNotifications,
}) {
  const { user } = useAuth();
  const unreadCount = useUnreadCount();
  const unreadMessageCount = useUnreadMessageCount();
  const [search, setSearch] = useState(initialSearch || "");
  const [therapists, setTherapists] = useState([]);
  const [allSpecializations, setAllSpecializations] = useState([]);
  const [selectedSpecialization, setSelectedSpecialization] = useState(null);
  const [sortBy, setSortBy] = useState("recommended");
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);

  const SORT_OPTIONS = [
    { value: "recommended", label: "Recommended" },
    { value: "rating", label: "Highest Rated" },
    { value: "experience", label: "Most Experienced" },
    { value: "reviews", label: "Most Reviewed" },
  ];

  // Build the filter menu's specialization list from a one-time unfiltered
  // fetch, so choosing a filter later doesn't shrink the menu's own options.
  useEffect(() => {
    apiGet("/therapists")
      .then(({ therapists }) => {
        const specs = new Set();
        therapists.forEach((t) => t.specializations.forEach((s) => specs.add(s)));
        setAllSpecializations([...specs].sort());
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedSpecialization) params.set("specialization", selectedSpecialization);
    if (sortBy !== "recommended") params.set("sortBy", sortBy);
    const qs = params.toString();
    apiGet(`/therapists${qs ? `?${qs}` : ""}`)
      .then(({ therapists }) => setTherapists(therapists))
      .catch(() => {});
  }, [selectedSpecialization, sortBy]);

  const filteredTherapists = therapists.filter((therapist) =>
    therapist.name.toLowerCase().includes(search.toLowerCase()) ||
    (therapist.title || "").toLowerCase().includes(search.toLowerCase()) ||
    therapist.specializations.some((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <View style={styles.container}>

      {/* SIDEBAR */}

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
          >
            <Ionicons
              name="people-outline"
              size={23}
              color="#32B8B0"
            />

            <Text style={styles.navTextActive}>
              Counsellors
            </Text>
          </TouchableOpacity>

          {/* Appointments */}

          <TouchableOpacity
            style={styles.navItem}
            onPress={onAppointments}
          >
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

            {unreadMessageCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {unreadMessageCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Resources */}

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

          {/* Mood Tracker */}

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

          {/* Profile */}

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

          {/* Settings */}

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

          {/* Logout */}

          <TouchableOpacity
            style={styles.navItem}
            onPress={onLogout}
          >
            <Ionicons
              name="log-out-outline"
              size={23}
              color="#718096"
            />

            <Text style={styles.navText}>
              Logout
            </Text>
          </TouchableOpacity>

        </ScrollView>

      </View>


      {/* MAIN CONTENT */}

      <ScrollView
        style={styles.main}
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}

        <View style={styles.header}>

          <View style={styles.searchBoxHeader}>

            <Ionicons
              name="search-outline"
              size={21}
              color="#718096"
            />

            <Text style={styles.headerSearchText}>
              Search
            </Text>

          </View>


          <View style={styles.headerRight}>

            <TouchableOpacity style={styles.notification}
             onPress={onNotifications}>

              <Ionicons
                name="notifications-outline"
                size={25}
                color="#718096"
              />

              {unreadCount > 0 && (
                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationBadgeText}>
                    {unreadCount}
                  </Text>
                </View>
              )}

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

              <Ionicons
                name="chevron-down"
                size={18}
                color="#718096"
              />

            </View>

          </View>

        </View>


        {/* PAGE TITLE */}

        <View style={styles.titleSection}>

          <Text style={styles.pageTitle}>
            Find a Counsellor
          </Text>

          <Text style={styles.pageSubtitle}>
            Connect with a qualified professional who can
            support you on your mental health journey.
          </Text>

        </View>


        {/* SEARCH AND FILTER */}

        <View style={styles.filterContainer}>

          <View style={styles.searchContainer}>

            <Ionicons
              name="search-outline"
              size={22}
              color="#718096"
            />

            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search by name, specialty..."
              placeholderTextColor="#9AA7B8"
              style={styles.searchInput}
            />

          </View>


          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => {
              setShowFilterMenu((v) => !v);
              setShowSortMenu(false);
            }}
          >

            <Ionicons
              name="options-outline"
              size={21}
              color="#52637A"
            />

            <Text style={styles.filterText}>
              {selectedSpecialization || "Filters"}
            </Text>

          </TouchableOpacity>

        </View>

        {showFilterMenu && (
          <View style={styles.dropdownMenu}>
            <TouchableOpacity
              style={styles.dropdownItem}
              onPress={() => {
                setSelectedSpecialization(null);
                setShowFilterMenu(false);
              }}
            >
              <Text style={[styles.dropdownItemText, !selectedSpecialization && styles.dropdownItemTextActive]}>
                All Specializations
              </Text>
            </TouchableOpacity>
            {allSpecializations.map((spec) => (
              <TouchableOpacity
                key={spec}
                style={styles.dropdownItem}
                onPress={() => {
                  setSelectedSpecialization(spec);
                  setShowFilterMenu(false);
                }}
              >
                <Text style={[styles.dropdownItemText, selectedSpecialization === spec && styles.dropdownItemTextActive]}>
                  {spec}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}


        {/* THERAPIST COUNT */}

        <View style={styles.resultsHeader}>

          <Text style={styles.resultsText}>
            {filteredTherapists.length} therapists available
          </Text>

          <TouchableOpacity
            style={styles.sortButton}
            onPress={() => {
              setShowSortMenu((v) => !v);
              setShowFilterMenu(false);
            }}
          >

            <Text style={styles.sortText}>
              {SORT_OPTIONS.find((o) => o.value === sortBy)?.label}
            </Text>

            <Ionicons
              name={showSortMenu ? "chevron-up" : "chevron-down"}
              size={17}
              color="#718096"
            />

          </TouchableOpacity>

        </View>

        {showSortMenu && (
          <View style={[styles.dropdownMenu, styles.dropdownMenuRight]}>
            {SORT_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={styles.dropdownItem}
                onPress={() => {
                  setSortBy(option.value);
                  setShowSortMenu(false);
                }}
              >
                <Text style={[styles.dropdownItemText, sortBy === option.value && styles.dropdownItemTextActive]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}


        {/* THERAPIST CARDS */}

        <View style={styles.cardsContainer}>

          {filteredTherapists.map((therapist) => (

            <View
              key={therapist.id}
              style={styles.therapistCard}
            >

              {/* IMAGE */}

              <View style={styles.imageContainer}>

                <Image
                  source={require("../../assets/images/hero.png")}
                  style={styles.therapistImage}
                  resizeMode="cover"
                />

                {therapist.acceptingAppointments && <View style={styles.onlineDot} />}

              </View>


              {/* INFORMATION */}

              <View style={styles.therapistInfo}>

                <Text style={styles.therapistName}>
                  {therapist.name}
                </Text>

                <Text style={styles.therapistTitle}>
                  {therapist.title}
                </Text>

                {/* Rating */}

                <View style={styles.ratingRow}>

                  <Ionicons
                    name="star"
                    size={17}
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


                {/* Specializations */}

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


                {/* Availability */}

                <View style={styles.availabilityRow}>

                  <Ionicons
                    name={therapist.acceptingAppointments ? "checkmark-circle" : "close-circle-outline"}
                    size={18}
                    color={therapist.acceptingAppointments ? "#32B8B0" : "#9AA7B8"}
                  />

                  <Text style={styles.availabilityText}>
                    {therapist.acceptingAppointments ? "Accepting new appointments" : "Not currently accepting"}
                  </Text>

                </View>


                {/* BUTTONS */}

                <View style={styles.buttonsRow}>

                  <TouchableOpacity
                    style={styles.profileButton}
                    onPress={() => onViewProfile(therapist)}
                  >

                    <Text style={styles.profileButtonText}>
                      View Profile
                    </Text>

                  </TouchableOpacity>


                  <TouchableOpacity
                    style={styles.bookButton}
                    onPress={() => onBookAppointment(therapist)}
                  >

                    <Text style={styles.bookButtonText}>
                      Book Appointment
                    </Text>

                  </TouchableOpacity>

                </View>

              </View>

            </View>

          ))}

        </View>


        {/* EMPTY SEARCH */}

        {filteredTherapists.length === 0 && (

          <View style={styles.emptyState}>

            <Ionicons
              name="search-outline"
              size={55}
              color="#B5C4CE"
            />

            <Text style={styles.emptyTitle}>
              No therapists found
            </Text>

            <Text style={styles.emptyText}>
              Try searching for a different name or specialty.
            </Text>

          </View>

        )}

      </ScrollView>

    </View>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#F8FBFC",
    minHeight: "100vh",
  },


  /* SIDEBAR */

  sidebar: {
    width: 270,
    alignSelf: "stretch",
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


  /* HEADER */

  header: {
    height: 95,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  searchBoxHeader: {
    width: 350,
    height: 48,
    borderRadius: 25,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1E9EE",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
  },

  headerSearchText: {
    marginLeft: 10,
    color: "#8A98A8",
    fontSize: 14,
  },

  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },

  notification: {
    marginRight: 25,
    position: "relative",
  },

  notificationBadge: {
    position: "absolute",
    right: -7,
    top: -8,
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: "#8074E8",
    justifyContent: "center",
    alignItems: "center",
  },

  notificationBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },

  profilePreview: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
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


  /* TITLE */

  titleSection: {
    marginTop: 15,
    marginBottom: 25,
  },

  pageTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: "#13294B",
  },

  pageSubtitle: {
    marginTop: 8,
    color: "#718096",
    fontSize: 16,
    lineHeight: 25,
    maxWidth: 650,
  },


  /* FILTER */

  filterContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  searchContainer: {
    flex: 1,
    height: 52,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DCE6EC",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#13294B",
    outlineStyle: "none",
  },

  filterButton: {
    height: 52,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#DCE6EC",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  filterText: {
    color: "#52637A",
    fontSize: 15,
    fontWeight: "600",
  },

  dropdownMenu: {
    marginTop: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DCE6EC",
    borderRadius: 12,
    paddingVertical: 6,
    alignSelf: "flex-end",
    minWidth: 220,
  },

  dropdownMenuRight: {
    marginTop: -10,
    marginBottom: 10,
  },

  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },

  dropdownItemText: {
    fontSize: 14,
    color: "#52637A",
  },

  dropdownItemTextActive: {
    color: "#20A995",
    fontWeight: "700",
  },


  /* RESULTS */

  resultsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 30,
    marginBottom: 18,
  },

  resultsText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#52637A",
  },

  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  sortText: {
    color: "#718096",
    fontSize: 14,
  },


  /* CARDS */

  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
    paddingBottom: 40,
  },

  therapistCard: {
    width: "31.5%",
    minWidth: 300,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E4ECF1",
    overflow: "hidden",
  },

  imageContainer: {
    height: 200,
    backgroundColor: "#EAF9F8",
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },

  therapistImage: {
    width: "100%",
    height: "100%",
  },

  onlineDot: {
    position: "absolute",
    bottom: 12,
    right: 15,
    width: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: "#43C59E",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  therapistInfo: {
    padding: 20,
  },

  therapistName: {
    fontSize: 19,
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
    marginTop: 12,
  },

  rating: {
    marginLeft: 6,
    fontWeight: "700",
    color: "#13294B",
  },

  reviews: {
    marginLeft: 5,
    color: "#8A98A8",
    fontSize: 13,
  },

  specialties: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 15,
  },

  specialtyTag: {
    backgroundColor: "#F0F7F8",
    borderRadius: 15,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },

  specialtyText: {
    color: "#52637A",
    fontSize: 11,
  },

  availabilityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 17,
  },

  availabilityText: {
    marginLeft: 7,
    color: "#32B8B0",
    fontSize: 13,
    fontWeight: "600",
  },

  buttonsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 18,
  },

  profileButton: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#4CC9C0",
    justifyContent: "center",
    alignItems: "center",
  },

  profileButtonText: {
    color: "#32B8B0",
    fontSize: 12,
    fontWeight: "600",
  },

  bookButton: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#4CC9C0",
    justifyContent: "center",
    alignItems: "center",
  },

  bookButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },


  /* EMPTY STATE */

  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 80,
  },

  emptyTitle: {
    marginTop: 15,
    fontSize: 20,
    fontWeight: "700",
    color: "#13294B",
  },

  emptyText: {
    marginTop: 7,
    color: "#718096",
    fontSize: 14,
  },

});