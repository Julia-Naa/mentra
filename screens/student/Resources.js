import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Linking,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPost, apiDelete } from "../../api/client";
import InfoModal, { Paragraph } from "../../components/InfoModal";
import { useAuth } from "../../context/AuthContext";
import { useUnreadCount } from "../../hooks/useUnreadCount";

const TYPE_ICONS = {
  Article: "document-text-outline",
  Video: "play-circle-outline",
  Guide: "book-outline",
};

const categories = [
  "All",
  "Articles",
  "Videos",
  "Guides",
];

export default function Resources({
  onDashboard,
  onTherapists,
  onAppointments,
  onMessages,
  onMoodTracker,
  onProfile,
  onSettings,
  onLogout,
  onNotifications,
}) {
  const { width } = useWindowDimensions();

  const isMobile = width < 900;
  const { user } = useAuth();
  const unreadCount = useUnreadCount();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [resources, setResources] = useState([]);
  const [viewingResource, setViewingResource] = useState(null);

  useEffect(() => {
    apiGet("/resources")
      .then(({ resources }) =>
        setResources(resources.map((r) => ({ ...r, description: r.body, icon: TYPE_ICONS[r.type] || "document-text-outline" })))
      )
      .catch(() => {});
  }, []);

  const openResource = (resource) => {
    if (resource?.url) {
      Linking.openURL(resource.url);
    } else if (resource) {
      // Most seeded resources are self-contained (the body text is the whole
      // guide) rather than a link out — show it in place instead of leaving
      // the button with nowhere to go.
      setViewingResource(resource);
    }
  };

  const toggleBookmark = async (resource) => {
    setResources((prev) =>
      prev.map((r) => (r.id === resource.id ? { ...r, isBookmarked: !r.isBookmarked } : r))
    );
    try {
      if (resource.isBookmarked) {
        await apiDelete(`/resources/${resource.id}/bookmark`);
      } else {
        await apiPost(`/resources/${resource.id}/bookmark`);
      }
    } catch {
      // Revert the optimistic toggle if the request failed.
      setResources((prev) =>
        prev.map((r) => (r.id === resource.id ? { ...r, isBookmarked: resource.isBookmarked } : r))
      );
    }
  };

  const filteredResources = resources.filter((resource) => {
    const matchesCategory =
      selectedCategory === "All" ||
      resource.type === selectedCategory.slice(0, -1);

    const matchesSearch =
      resource.title
        .toLowerCase()
        .includes(searchText.toLowerCase()) ||
      (resource.category || "")
        .toLowerCase()
        .includes(searchText.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <View style={styles.container}>

      {/* SIDEBAR */}
      {!isMobile && (
        <View style={styles.sidebar}>

          <View style={styles.logoContainer}>
             <Image
               source={require("../../assets/images/mentra-logo.png")}
               style={styles.logo}
              resizeMode="contain"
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
              icon="people-outline"
              title="Counsellors"
              onPress={onTherapists}
            />

            <SidebarItem
              icon="calendar-outline"
              title="Appointments"
              onPress={onAppointments}
            />

            <SidebarItem
              icon="chatbubble-outline"
              title="Messages"
              onPress={onMessages}
            />

            <SidebarItem
              icon="book-outline"
              title="Resources"
              active
            />

            <SidebarItem
              icon="happy-outline"
              title="Mood Tracker"
              onPress={onMoodTracker}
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

            <SidebarItem
              icon="help-circle-outline"
              title="Help & Support"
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

        {/* DESKTOP TOP BAR */}
        {!isMobile && (
          <View style={styles.topBar}>

            <View style={styles.topSearch}>
              <Ionicons
                name="search-outline"
                size={20}
                color="#91A0B7"
              />

              <TextInput
                value={searchText}
                onChangeText={setSearchText}
                placeholder="Search for therapists, resources..."
                placeholderTextColor="#91A0B7"
                style={styles.topSearchInput}
              />
            </View>

            <View style={styles.userInfo}>

              <TouchableOpacity style={styles.notificationButton}
                onPress={onNotifications}
              >
                <Ionicons
                  name="notifications-outline"
                  size={23}
                  color="#607794"
                />

                {unreadCount > 0 && (
                  <View style={styles.notificationBadge}>
                    <Text style={styles.notificationText}>{unreadCount}</Text>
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
                <Text style={styles.userName}>{user?.name}</Text>
                <Text style={styles.userRole}>Student</Text>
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

          {/* PAGE INTRO */}
          <View style={styles.introSection}>
            <Text style={styles.pageTitle}>
              Mental Health Resources
            </Text>

            <Text style={styles.pageSubtitle}>
              Helpful information, guides and videos to support your
              mental wellbeing.
            </Text>
          </View>

          {/* SEARCH */}
          <View style={styles.resourceSearch}>
            <Ionicons
              name="search-outline"
              size={21}
              color="#91A0B7"
            />

            <TextInput
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search resources..."
              placeholderTextColor="#91A0B7"
              style={styles.resourceSearchInput}
            />
          </View>

          {/* CATEGORIES */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categories}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.categoryButton,
                  selectedCategory === category &&
                    styles.categoryButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === category &&
                      styles.categoryTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* FEATURED */}
          {selectedCategory === "All" && searchText === "" && resources.length > 0 && (
            <View style={styles.featuredCard}>

              <View style={styles.featuredText}>
                <View style={styles.featuredTag}>
                  <Text style={styles.featuredTagText}>
                    FEATURED RESOURCE
                  </Text>
                </View>

                <Text style={styles.featuredTitle}>
                  {resources[0].title}
                </Text>

                <Text style={styles.featuredDescription}>
                  {resources[0].description}
                </Text>

                <TouchableOpacity
                  style={styles.featuredButton}
                  onPress={() => openResource(resources[0])}
                >
                  <Text style={styles.featuredButtonText}>
                    {resources[0].type === "Video" ? "Watch Now" : "Read Guide"}
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.featuredIcon}>
                <Ionicons
                  name="heart-circle-outline"
                  size={105}
                  color="#FFFFFF"
                />
              </View>

            </View>
          )}

          {/* RESOURCE HEADER */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory === "All"
                ? "Explore Resources"
                : selectedCategory}
            </Text>

            <Text style={styles.resourceCount}>
              {filteredResources.length} resources
            </Text>
          </View>

          {/* RESOURCE GRID */}
          <View
            style={[
              styles.resourceGrid,
              isMobile && styles.resourceGridMobile,
            ]}
          >
            {filteredResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                onOpen={() => openResource(resource)}
                onBookmark={() => toggleBookmark(resource)}
              />
            ))}
          </View>

          {filteredResources.length === 0 && (
            <View style={styles.emptyState}>
              <Ionicons
                name="search-outline"
                size={50}
                color="#B4C3D1"
              />

              <Text style={styles.emptyTitle}>
                No resources found
              </Text>

              <Text style={styles.emptyText}>
                Try searching for another topic or category.
              </Text>
            </View>
          )}

        </ScrollView>
      </View>

      <InfoModal visible={!!viewingResource} onClose={() => setViewingResource(null)} title={viewingResource?.title || ""}>
        <Paragraph>{viewingResource?.body}</Paragraph>
      </InfoModal>
    </View>
  );
}


/* RESOURCE CARD */

function ResourceCard({ resource, onOpen, onBookmark }) {
  const getTypeColor = () => {
    if (resource.type === "Article") return "#EAF0FF";
    if (resource.type === "Video") return "#FFE9EF";
    return "#E8F8F5";
  };

  const getTypeTextColor = () => {
    if (resource.type === "Article") return "#4169E1";
    if (resource.type === "Video") return "#E74C70";
    return "#20A995";
  };

  return (
    <View style={styles.resourceCard}>

      <View style={styles.resourceImage}>
        <View
          style={[
            styles.resourceIconCircle,
            {
              backgroundColor: getTypeColor(),
            },
          ]}
        >
          <Ionicons
            name={resource.icon}
            size={35}
            color={getTypeTextColor()}
          />
        </View>
      </View>

      <View style={styles.resourceBody}>

        <View style={styles.resourceTopRow}>

          <View
            style={[
              styles.typeBadge,
              {
                backgroundColor: getTypeColor(),
              },
            ]}
          >
            <Text
              style={[
                styles.typeText,
                {
                  color: getTypeTextColor(),
                },
              ]}
            >
              {resource.type}
            </Text>
          </View>

          <TouchableOpacity onPress={onBookmark}>
            <Ionicons
              name={resource.isBookmarked ? "bookmark" : "bookmark-outline"}
              size={20}
              color={resource.isBookmarked ? "#4CC9C0" : "#8192AA"}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.resourceTitle}>
          {resource.title}
        </Text>

        <Text
          numberOfLines={3}
          style={styles.resourceDescription}
        >
          {resource.description}
        </Text>

        <View style={styles.resourceBottom}>

          <View style={styles.duration}>
            <Ionicons
              name="time-outline"
              size={16}
              color="#8192AA"
            />

            <Text style={styles.durationText}>
              {resource.duration}
            </Text>
          </View>

          <TouchableOpacity style={styles.openButton} onPress={onOpen}>
            <Text style={styles.openButtonText}>
              {resource.type === "Video"
                ? "Watch"
                : "Read"}
            </Text>

            <Ionicons
              name="arrow-forward"
              size={15}
              color="#42C4BE"
            />
          </TouchableOpacity>

        </View>
      </View>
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
    alignItems: "flex-start",
    marginBottom: 25,
    paddingLeft: 10,
  },

  logo: {
    width: 150,
    height: 70,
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

  topSearch: {
    width: 510,
    height: 50,
    borderWidth: 1,
    borderColor: "#DDE7EE",
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
  },

  topSearchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: "#17345F",
    outlineStyle: "none",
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

  introSection: {
    marginBottom: 20,
  },

  pageTitle: {
    fontSize: 30,
    fontWeight: "700",
    color: "#17345F",
  },

  pageSubtitle: {
    fontSize: 15,
    color: "#70819D",
    marginTop: 8,
  },

  /* SEARCH */

  resourceSearch: {
    height: 52,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDE7EE",
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 17,
    marginBottom: 18,
  },

  resourceSearchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: "#17345F",
    outlineStyle: "none",
  },

  /* CATEGORIES */

  categories: {
    marginBottom: 25,
  },

  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDE7EE",
    marginRight: 10,
  },

  categoryButtonActive: {
    backgroundColor: "#42C4BE",
    borderColor: "#42C4BE",
  },

  categoryText: {
    fontSize: 14,
    color: "#607794",
    fontWeight: "500",
  },

  categoryTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  /* FEATURED */

  featuredCard: {
    minHeight: 245,
    backgroundColor: "#E9F9F7",
    borderRadius: 20,
    padding: 28,
    flexDirection: "row",
    overflow: "hidden",
    marginBottom: 35,
  },

  featuredText: {
    flex: 1,
    maxWidth: 700,
  },

  featuredTag: {
    alignSelf: "flex-start",
    backgroundColor: "#42C4BE",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginBottom: 13,
  },

  featuredTagText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  featuredTitle: {
    fontSize: 24,
    lineHeight: 31,
    fontWeight: "700",
    color: "#17345F",
  },

  featuredDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: "#607794",
    marginTop: 9,
    maxWidth: 650,
  },

  featuredButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#42C4BE",
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 22,
    marginTop: 17,
    gap: 8,
  },

  featuredButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  featuredIcon: {
    width: 190,
    justifyContent: "center",
    alignItems: "center",
  },

  /* SECTION */

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: "#17345F",
  },

  resourceCount: {
    fontSize: 13,
    color: "#8192AA",
  },

  /* RESOURCE GRID */

  resourceGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
  },

  resourceGridMobile: {
    flexDirection: "column",
  },

  resourceCard: {
    flexGrow: 1,
    flexBasis: 320,
    maxWidth: 430,
    minHeight: 350,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DFE9EF",
    borderRadius: 18,
    overflow: "hidden",
  },

  resourceImage: {
    height: 125,
    backgroundColor: "#F2F8FA",
    justifyContent: "center",
    alignItems: "center",
  },

  resourceIconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
  },

  resourceBody: {
    padding: 18,
    flex: 1,
  },

  resourceTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },

  typeText: {
    fontSize: 11,
    fontWeight: "700",
  },

  resourceTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#17345F",
    marginTop: 12,
  },

  resourceDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: "#70819D",
    marginTop: 7,
  },

  resourceBottom: {
    marginTop: "auto",
    paddingTop: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  duration: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  durationText: {
    fontSize: 12,
    color: "#8192AA",
  },

  openButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  openButtonText: {
    fontSize: 13,
    color: "#42C4BE",
    fontWeight: "700",
  },

  /* EMPTY */

  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 80,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#17345F",
    marginTop: 15,
  },

  emptyText: {
    fontSize: 14,
    color: "#8192AA",
    marginTop: 7,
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