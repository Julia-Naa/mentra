import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPatch, apiPost } from "../../api/client";
import { onNotification } from "../../api/socket";

function timeAgo(iso) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function Notifications({
  onBack,
  onAppointments,
  onMessages,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [items, setItems] = useState([]);

  const load = useCallback(() => {
    apiGet("/notifications").then(({ notifications }) => setItems(notifications));
  }, []);

  useEffect(() => {
    load();
    return onNotification(load);
  }, [load]);

  const markAsRead = async (id) => {
    setItems((current) =>
      current.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
    await apiPatch(`/notifications/${id}/read`);
  };

  const markAllAsRead = async () => {
    setItems((current) => current.map((notification) => ({ ...notification, read: true })));
    await apiPost("/notifications/read-all");
  };

  const unreadCount = items.filter(
    (notification) => !notification.read
  ).length;

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <TouchableOpacity
          onPress={onBack}
          style={styles.backButton}
        >
          <Ionicons
            name="arrow-back-outline"
            size={24}
            color="#17345F"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Notifications
        </Text>

        <View style={{ width: 24 }} />

      </View>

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
              Stay updated with your Mentra activities.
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

        {/* NOTIFICATION HEADER */}
        <View style={styles.sectionHeader}>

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
        {items.length > 0 ? (
          <View style={styles.notificationCard}>

            {items.map((notification, index) => (

              <TouchableOpacity
                key={notification.id}
                onPress={() => {
                  markAsRead(notification.id);

                  if (notification.type.startsWith("appointment_")) {
                    onAppointments();
                  } else if (notification.type === "message_received") {
                    onMessages();
                  }
                }}
                style={[
                  styles.notificationItem,

                  index !== items.length - 1 &&
                    styles.notificationBorder,

                  !notification.read &&
                    styles.unreadItem,
                ]}
              >

                {/* ICON */}
                <View style={styles.iconContainer}>
                  <Ionicons
                    name={
                      notification.type.startsWith("appointment_")
                        ? "calendar-outline"
                        : notification.type === "message_received"
                        ? "chatbubble-outline"
                        : "notifications-outline"
                    }
                    size={22}
                    color="#42C4BE"
                  />
                </View>

                {/* TEXT */}
                <View style={styles.notificationContent}>

                  <View style={styles.titleLine}>

                    <Text style={styles.notificationTitle}>
                      {notification.title}
                    </Text>

                    {!notification.read && (
                      <View style={styles.unreadDot} />
                    )}

                  </View>

                  <Text style={styles.notificationMessage}>
                    {notification.message}
                  </Text>

                  <Text style={styles.notificationTime}>
                    {timeAgo(notification.createdAt)}
                  </Text>

                </View>

                <Ionicons
                  name="chevron-forward-outline"
                  size={18}
                  color="#A5B3C2"
                />

              </TouchableOpacity>

            ))}

          </View>
        ) : (

          /* EMPTY STATE */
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
              You don't have any notifications yet.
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

  header: {
    height: 75,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5EEF2",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 22,
  },

  backButton: {
    width: 35,
    height: 35,
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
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
    marginBottom: 28,
  },

  title: {
    color: "#17345F",
    fontSize: 28,
    fontWeight: "700",
  },

  subtitle: {
    color: "#71829B",
    fontSize: 13,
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

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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

  iconContainer: {
    width: 47,
    height: 47,
    borderRadius: 14,
    backgroundColor: "#EAF9F7",
    alignItems: "center",
    justifyContent: "center",
  },

  notificationContent: {
    flex: 1,
    marginLeft: 15,
    marginRight: 10,
  },

  titleLine: {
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
    padding: 50,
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