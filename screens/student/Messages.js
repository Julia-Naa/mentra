import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { apiGet, apiPost } from "../../api/client";
import { onMessage } from "../../api/socket";
import { useAuth } from "../../context/AuthContext";

export default function Messages({
  onDashboard,
  onTherapists,
  onAppointments,
  onResources,
  onMoodTracker,
  onProfile,
  onSettings,
  onLogout,
  onNotifications,
}) {
  const { user } = useAuth();
  const [showSidebar, setShowSidebar] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messageText, setMessageText] = useState("");
  const [chatMessages, setChatMessages] = useState([]);

  const loadConversations = useCallback(() => {
    apiGet("/messages/conversations").then(({ conversations }) => {
      setConversations(conversations);
      setActiveChat((current) => current || conversations[0] || null);
    });
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  // Re-fetch the thread whenever the selected conversation changes — this is
  // what makes switching conversations actually show the right messages.
  useEffect(() => {
    if (!activeChat) {
      setChatMessages([]);
      return;
    }
    apiGet(`/messages?with=${activeChat.id}`).then(({ messages }) => setChatMessages(messages));
  }, [activeChat]);

  useEffect(() => {
    return onMessage((message) => {
      if (activeChat && (message.senderId === activeChat.id || message.receiverId === activeChat.id)) {
        setChatMessages((current) => [...current, message]);
      }
      loadConversations();
    });
  }, [activeChat, loadConversations]);

  const handleSend = async () => {
    const content = messageText.trim();
    if (!content || !activeChat) return;
    setMessageText("");
    const { message } = await apiPost("/messages", { receiverId: activeChat.id, content });
    setChatMessages((current) => [...current, message]);
    loadConversations();
  };

  const navItem = (icon, label, onPress, active = false) => (
    <TouchableOpacity
      style={[styles.menuItem, active && styles.activeMenu]}
      onPress={() => {
        setShowSidebar(false);
        onPress && onPress();
      }}
    >
      <Ionicons name={icon} size={23} color={active ? "#4CC9C0" : "#7183A7"} />
      <Text style={active ? styles.activeMenuText : styles.menuText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.page}>

      {/* TOP BAR */}

      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setShowSidebar(true)}
        >
          <Ionicons name="menu-outline" size={26} color="#162D55" />
        </TouchableOpacity>

        <View style={styles.profileArea}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={22} color="#FFFFFF" />
          </View>

          <View>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userRole}>Student</Text>
          </View>

          <Ionicons name="chevron-down-outline" size={18} color="#7183A7" />
        </View>
      </View>


      {/* CONTENT */}

      <View style={styles.content}>

        {/* CONVERSATIONS PANEL */}

        <View style={styles.conversationsPanel}>

          <View style={styles.conversationsHeader}>
            <Text style={styles.conversationsTitle}>Conversations</Text>
            <TouchableOpacity style={styles.composeButton}>
              <Ionicons name="create-outline" size={20} color="#32B8B0" />
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={19} color="#8795B2" />
            <TextInput
              placeholder="Search conversations..."
              placeholderTextColor="#8795B2"
              style={styles.searchInput}
            />
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {conversations.map((conv) => (
              <TouchableOpacity
                key={conv.id}
                style={[
                  styles.conversationItem,
                  activeChat?.id === conv.id && styles.conversationItemActive,
                ]}
                onPress={() => setActiveChat(conv)}
              >
                <View style={styles.convAvatarWrap}>
                  <View style={styles.convAvatar}>
                    <Ionicons name="person" size={22} color="#32B8B0" />
                  </View>
                  {conv.online && <View style={styles.onlineDot} />}
                </View>

                <View style={styles.convTextWrap}>
                  <View style={styles.convTopRow}>
                    <Text style={styles.convName}>{conv.name}</Text>
                    <Text style={styles.convTime}>
                      {conv.lastMessageAt ? new Date(conv.lastMessageAt).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" }) : ""}
                    </Text>
                  </View>
                  <Text style={styles.convLastMessage} numberOfLines={1}>
                    {conv.lastMessage || "No messages yet"}
                  </Text>
                </View>

                {conv.unread > 0 && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadBadgeText}>{conv.unread}</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>

        </View>


        {/* CHAT PANEL */}

        <View style={styles.chatPanel}>

          {activeChat ? (
            <>
          <View style={styles.chatHeader}>
            <View style={styles.chatHeaderLeft}>
              <View style={styles.chatAvatarWrap}>
                <View style={styles.convAvatar}>
                  <Ionicons name="person" size={22} color="#32B8B0" />
                </View>
                {activeChat.online && <View style={styles.onlineDot} />}
              </View>

              <View>
                <Text style={styles.chatHeaderName}>{activeChat.name}</Text>
                <View style={styles.statusRow}>
                  {activeChat.online && <View style={styles.statusDot} />}
                  <Text style={styles.chatHeaderStatus}>
                    {activeChat.online ? "Online" : "Offline"}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <ScrollView style={styles.messagesArea} contentContainerStyle={styles.messagesContent}>
            {chatMessages.map((msg) => {
              const isMe = msg.senderId === user?.id;
              return (
                <View
                  key={msg.id}
                  style={[
                    styles.messageBubbleWrap,
                    isMe ? styles.messageBubbleWrapMe : styles.messageBubbleWrapThem,
                  ]}
                >
                  <View
                    style={[
                      styles.messageBubble,
                      isMe ? styles.messageBubbleMe : styles.messageBubbleThem,
                    ]}
                  >
                    <Text style={isMe ? styles.messageTextMe : styles.messageTextThem}>
                      {msg.content}
                    </Text>
                    <Text style={isMe ? styles.messageTimeMe : styles.messageTimeThem}>
                      {new Date(msg.createdAt).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
                    </Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>

          <View style={styles.messageInputBar}>
            <TextInput
              value={messageText}
              onChangeText={setMessageText}
              placeholder="Type a message..."
              placeholderTextColor="#8795B2"
              style={styles.messageInput}
              onSubmitEditing={handleSend}
            />

            <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
              <Ionicons name="send" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
            </>
          ) : (
            <View style={styles.emptyChat}>
              <Text style={styles.emptyChatText}>Select a conversation to start messaging.</Text>
            </View>
          )}

        </View>

      </View>


      {/*SLIDE-IN SIDEBAR*/}

      {showSidebar && (
        <View style={styles.sidebarOverlayWrap}>

          {/* backdrop — tap to close */}
          <Pressable
            style={styles.sidebarBackdrop}
            onPress={() => setShowSidebar(false)}
          />

          <View style={styles.sidebar}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.sidebarContent}>

              <View style={styles.sidebarTopRow}>
                <Image
                  source={require("../../assets/images/mentra-logo.png")}
                  style={styles.logo}
                  resizeMode="contain"
                />
                <TouchableOpacity onPress={() => setShowSidebar(false)}>
                  <Ionicons name="close-outline" size={26} color="#7183A7" />
                </TouchableOpacity>
              </View>

              <View style={styles.menu}>
                {navItem("home-outline", "Dashboard", onDashboard)}
                {navItem("people-outline", "Counsellors", onTherapists)}
                {navItem("calendar-outline", "Appointments", onAppointments)}
                {navItem("chatbubble-outline", "Messages", null, true)}
                {navItem("book-outline", "Resources", onResources)}
                {navItem("happy-outline", "Mood Tracker", onMoodTracker)}
                {navItem("person-outline", "Profile", onProfile)}
                {navItem("settings-outline", "Settings", onSettings)}
                {navItem("log-out-outline", "Logout", onLogout)}
              </View>

            </ScrollView>
          </View>

        </View>
      )}

    </View>
  );
}


const styles = StyleSheet.create({

  page: {
    flex: 1,
    backgroundColor: "#F8FBFC",
    minHeight: "100vh",
  },

  /* TOP BAR */

  topBar: {
    height: 80,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 30,
  },

  menuButton: {
    width: 42,
    height: 42,
    justifyContent: "center",
    alignItems: "center",
  },

  profileArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#4CC9C0",
    justifyContent: "center",
    alignItems: "center",
  },

  userName: {
    color: "#162D55",
    fontWeight: "700",
    fontSize: 14,
  },

  userRole: {
    color: "#7183A7",
    fontSize: 12,
    marginTop: 2,
  },

  /* CONTENT */

  content: {
    flex: 1,
    flexDirection: "row",
    paddingHorizontal: 30,
    paddingBottom: 30,
    gap: 20,
  },

  /* CONVERSATIONS PANEL */

  conversationsPanel: {
    width: 400,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E4ECEF",
    paddingHorizontal: 20,
    paddingTop: 22,
  },

  conversationsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },

  conversationsTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#162D55",
  },

  composeButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#EAF9F7",
    justifyContent: "center",
    alignItems: "center",
  },

  searchContainer: {
    height: 46,
    backgroundColor: "#F4F7F9",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 12,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: "#162D55",
    outlineStyle: "none",
  },

  conversationItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 10,
    borderRadius: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F7",
  },

  conversationItemActive: {
    backgroundColor: "#EAF9F7",
    borderLeftWidth: 3,
    borderLeftColor: "#32B8B0",
  },

  convAvatarWrap: {
    position: "relative",
  },

  chatAvatarWrap: {
    position: "relative",
  },

  convAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#DFF3F1",
    justifyContent: "center",
    alignItems: "center",
  },

  onlineDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#43C59E",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  convTextWrap: {
    flex: 1,
    marginLeft: 12,
  },

  convTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  convName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#162D55",
  },

  convTime: {
    fontSize: 11,
    color: "#8795B2",
  },

  convLastMessage: {
    fontSize: 13,
    color: "#7183A7",
    marginTop: 3,
    maxWidth: 220,
  },

  unreadBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#32B8B0",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },

  unreadBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },

  /* CHAT PANEL */

  chatPanel: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E4ECEF",
    overflow: "hidden",
  },

  chatHeader: {
    height: 85,
    borderBottomWidth: 1,
    borderBottomColor: "#EDF2F4",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 25,
  },

  chatHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  chatHeaderName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#162D55",
  },

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 3,
    gap: 5,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#43C59E",
  },

  chatHeaderStatus: {
    fontSize: 12,
    color: "#7183A7",
  },

  chatHeaderIcons: {
    flexDirection: "row",
    gap: 10,
  },

  chatIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F4F7F9",
    justifyContent: "center",
    alignItems: "center",
  },

  messagesArea: {
    flex: 1,
  },

  messagesContent: {
    padding: 30,
  },

  messageBubbleWrap: {
    maxWidth: "62%",
    marginBottom: 16,
  },

  messageBubbleWrapMe: {
    alignSelf: "flex-end",
  },

  messageBubbleWrapThem: {
    alignSelf: "flex-start",
  },

  messageBubble: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
  },

  messageBubbleMe: {
    backgroundColor: "#32B8B0",
    borderBottomRightRadius: 4,
  },

  messageBubbleThem: {
    backgroundColor: "#F1F5F7",
    borderBottomLeftRadius: 4,
  },

  messageTextMe: {
    color: "#FFFFFF",
    fontSize: 14,
    lineHeight: 21,
  },

  messageTextThem: {
    color: "#162D55",
    fontSize: 14,
    lineHeight: 21,
  },

  messageTimeMe: {
    color: "#E4F7F5",
    fontSize: 11,
    marginTop: 6,
    textAlign: "right",
  },

  messageTimeThem: {
    color: "#8795B2",
    fontSize: 11,
    marginTop: 6,
    textAlign: "right",
  },

  messageInputBar: {
    height: 80,
    borderTopWidth: 1,
    borderTopColor: "#EDF2F4",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 25,
    gap: 12,
  },

  attachButton: {
    width: 42,
    height: 42,
    justifyContent: "center",
    alignItems: "center",
  },

  messageInput: {
    flex: 1,
    height: 48,
    backgroundColor: "#F4F7F9",
    borderRadius: 25,
    paddingHorizontal: 20,
    fontSize: 14,
    color: "#162D55",
    outlineStyle: "none",
  },

  emptyChat: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyChatText: {
    color: "#7183A7",
    fontSize: 14,
  },

  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#32B8B0",
    justifyContent: "center",
    alignItems: "center",
  },

  /* SLIDE-IN SIDEBAR */

  sidebarOverlayWrap: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    zIndex: 100,
  },

  sidebarBackdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(22, 45, 85, 0.35)",
  },

  sidebar: {
    width: 275,
    height: "100%",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 18,
    paddingTop: 25,
    borderRightWidth: 1,
    borderRightColor: "#EDF2F4",
  },

  sidebarTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  logo: {
    width: 140,
    height: 60,
  },

  menu: {
    width: "100%",
  },

  menuItem: {
    height: 51,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 7,
  },

  activeMenu: {
    backgroundColor: "#EAF9F7",
  },

  menuText: {
    color: "#536584",
    fontSize: 15,
    marginLeft: 17,
    fontWeight: "500",
  },

  activeMenuText: {
    color: "#162D55",
    fontSize: 15,
    marginLeft: 17,
    fontWeight: "700",
  },

});