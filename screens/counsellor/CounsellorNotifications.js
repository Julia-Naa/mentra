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

export default function CounsellorNotifications({
  onBack,
  onAppointments,
  onMessages,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "appointment",
      title: "New appointment request",
      message:
        "Nana Yaa has requested an appointment for Academic Support.",
      time: "10 minutes ago",
      unread: true,
    },
    {
      id: 2,
      type: "message",
      title: "New message from Ama Owusu",
      message:
        "Ama Owusu sent you a new message.",
      time: "35 minutes ago",
      unread: true,
    },
    {
      id: 3,
      type: "appointment",
      title: "Upcoming appointment",
      message:
        "Your appointment with Kwame Mensah starts at 12:30 PM today.",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 4,
      type: "appointment",
      title: "Appointment confirmed",
      message:
        "Your appointment with Esi Asante has been confirmed.",
      time: "Yesterday",
      unread: false,
    },
    {
      id: 5,
      type: "availability",
      title: "Availability reminder",
      message:
        "Remember to update your availability for next week.",
      time: "Yesterday",
      unread: false,
    },
  ]);

  const getIcon = (type) => {
    switch (type) {
      case "appointment":
        return "calendar-outline";

      case "message":
        return "chatbubble-outline";

      case "availability":
        return "time-outline";

      default:
        return "notifications-outline";
    }
  };

  const markAsRead = (id) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  return (
    <View style={styles.container}>

      {/* DESKTOP HEADER */}
      {!isMobile && (
        <View style={styles.topBar}>

          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
          >
            <Ionicons
              name="arrow-back-outline"
              size={21}
              color="#17345F"
            />

            <Text style={styles.backText}>
              Back
            </Text>
          </TouchableOpacity>

          <View style={styles.profileArea}>
            <View style={styles.profileAvatar}>
              <Ionicons
                name="person"
                size={18}
                color="#FFFFFF"
              />
            </View>

            <View>
              <Text style={styles.profileName}>
                Dr. Sarah Mensah
              </Text>

              <Text style={styles.profileRole}>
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
            Notifications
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

        {/* TITLE */}
        <View style={styles.titleRow}>

          <View>
            <Text style={styles.title}>
              Notifications
            </Text>

            <Text style={styles.subtitle}>
              Stay updated with your counselling activities.
            </Text>
          </View>

          {unreadCount > 0 && (
            <View style={styles.countBadge}>
              <Text style={styles.countText}>
                {unreadCount} new
              </Text>
            </View>
          )}

        </View>

        {/* QUICK ACTIONS */}
        <View style={styles.quickActions}>

          <TouchableOpacity
            style={styles.quickCard}
            onPress={onAppointments}
          >
            <View style={styles.quickIcon}>
              <Ionicons
                name="calendar-outline"
                size={21}
                color="#42C4BE"
              />
            </View>

            <View>
              <Text style={styles.quickTitle}>
                Appointments
              </Text>

              <Text style={styles.quickSubtitle}>
                View appointment activity
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickCard}
            onPress={onMessages}
          >
            <View style={styles.quickIconPurple}>
              <Ionicons
                name="chatbubble-outline"
                size={21}
                color="#7162E8"
              />
            </View>

            <View>
              <Text style={styles.quickTitle}>
                Messages
              </Text>

              <Text style={styles.quickSubtitle}>
                Check student messages
              </Text>
            </View>
          </TouchableOpacity>

        </View>

        {/* NOTIFICATION HEADER */}
        <View style={styles.notificationHeader}>

          <Text style={styles.sectionTitle}>
            Recent Notifications
          </Text>

          {unreadCount > 0 && (
            <TouchableOpacity onPress={markAllAsRead}>
              <Text style={styles.markAll}>
                Mark all as read
              </Text>
            </TouchableOpacity>
          )}

        </View>

        {/* NOTIFICATIONS */}
        <View style={styles.notificationCard}>

          {notifications.map((notification, index) => (

            <TouchableOpacity
              key={notification.id}
              activeOpacity={0.7}
              onPress={() => {
                markAsRead(notification.id);

                if (notification.type === "appointment") {
                  onAppointments();
                }

                if (notification.type === "message") {
                  onMessages();
                }
              }}
              style={[
                styles.notificationItem,
                index !== notifications.length - 1 &&
                  styles.notificationBorder,
                notification.unread &&
                  styles.unreadItem,
              ]}
            >

              {/* ICON */}
              <View
                style={[
                  styles.notificationIcon,
                  notification.type === "message" &&
                    styles.messageIcon,
                  notification.type === "availability" &&
                    styles.availabilityIcon,
                ]}
              >
                <Ionicons
                  name={getIcon(notification.type)}
                  size={21}
                  color={
                    notification.type === "message"
                      ? "#7162E8"
                      : notification.type === "availability"
                      ? "#F2A64B"
                      : "#42C4BE"
                  }
                />
              </View>

              {/* CONTENT */}
              <View style={styles.notificationContent}>

                <View style={styles.notificationTitleRow}>

                  <Text style={styles.notificationTitle}>
                    {notification.title}
                  </Text>

                  {notification.unread && (
                    <View style={styles.unreadDot} />
                  )}

                </View>

                <Text style={styles.notificationMessage}>
                  {notification.message}
                </Text>

                <Text style={styles.notificationTime}>
                  {notification.time}
                </Text>

              </View>

              <Ionicons
                name="chevron-forward-outline"
                size={18}
                color="#A1B0C2"
              />

            </TouchableOpacity>

          ))}

        </View>

        {/* EMPTY STATE */}
        {notifications.length === 0 && (
          <View style={styles.emptyState}>

            <View style={styles.emptyIcon}>
              <Ionicons
                name="notifications-off-outline"
                size={35}
                color="#42C4BE"
              />
            </View>

            <Text style={styles.emptyTitle}>
              You're all caught up
            </Text>

            <Text style={styles.emptyText}>
              You don't have any new notifications.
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
    backgroundColor: "#F8FCFC",
  },

  topBar: {
    height: 88,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E7EEF3",
    paddingHorizontal: 35,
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
    color: "#17345F",
    fontSize: 14,
    fontWeight: "600",
  },

  profileArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  profileAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#42C4BE",
    alignItems: "center",
    justifyContent: "center",
  },

  profileName: {
    color: "#17345F",
    fontSize: 14,
    fontWeight: "700",
  },

  profileRole: {
    color: "#70819D",
    fontSize: 12,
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
    color: "#17345F",
    fontSize: 17,
    fontWeight: "700",
  },

  content: {
    width: "100%",
    maxWidth: 1050,
    alignSelf: "center",
    padding: 35,
    paddingBottom: 60,
  },

  mobileContent: {
    padding: 18,
    paddingBottom: 50,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#17345F",
  },

  subtitle: {
    fontSize: 13,
    color: "#70819D",
    marginTop: 5,
  },

  countBadge: {
    backgroundColor: "#EEEAFE",
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 12,
  },

  countText: {
    color: "#7162E8",
    fontSize: 11,
    fontWeight: "700",
  },

  quickActions: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 30,
  },

  quickCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1EAEE",
    borderRadius: 15,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
  },

  quickIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: "#EAF9F7",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  quickIconPurple: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: "#F0EDFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  quickTitle: {
    color: "#17345F",
    fontSize: 13,
    fontWeight: "700",
  },

  quickSubtitle: {
    color: "#8192AA",
    fontSize: 11,
    marginTop: 4,
  },

  notificationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  sectionTitle: {
    color: "#17345F",
    fontSize: 17,
    fontWeight: "700",
  },

  markAll: {
    color: "#42AAA6",
    fontSize: 12,
    fontWeight: "700",
  },

  notificationCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1EAEE",
    borderRadius: 17,
    overflow: "hidden",
  },

  notificationItem: {
    minHeight: 105,
    paddingHorizontal: 20,
    paddingVertical: 17,
    flexDirection: "row",
    alignItems: "center",
  },

  notificationBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#EDF2F4",
  },

  unreadItem: {
    backgroundColor: "#FAFEFE",
  },

  notificationIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: "#EAF9F7",
    alignItems: "center",
    justifyContent: "center",
  },

  messageIcon: {
    backgroundColor: "#F0EDFF",
  },

  availabilityIcon: {
    backgroundColor: "#FFF5E9",
  },

  notificationContent: {
    flex: 1,
    marginLeft: 15,
    marginRight: 10,
  },

  notificationTitleRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  notificationTitle: {
    color: "#17345F",
    fontSize: 13,
    fontWeight: "700",
  },

  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#42C4BE",
    marginLeft: 7,
  },

  notificationMessage: {
    color: "#617694",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  notificationTime: {
    color: "#9AA8B9",
    fontSize: 10,
    marginTop: 6,
  },

  emptyState: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1EAEE",
    borderRadius: 17,
    padding: 45,
    alignItems: "center",
  },

  emptyIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#EAF9F7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  emptyTitle: {
    color: "#17345F",
    fontSize: 17,
    fontWeight: "700",
  },

  emptyText: {
    color: "#8192AA",
    fontSize: 12,
    marginTop: 6,
  },
});