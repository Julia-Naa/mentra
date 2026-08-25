import React, { useMemo, useState,useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CounsellorMessages({
  onDashboard,
  onAppointments,
  onStudents,
  onAvailability,
  onProfile,
  onSettings,
  onLogout,
}) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Ama Owusu",
      programme: "BSc Information Technology",
      online: true,
      unread: 2,
      lastMessage: "Thank you for today's session.",
      time: "10:42 AM",
      initials: "AO",
      messages: [
        {
          id: 1,
          sender: "student",
          text: "Good morning. I wanted to ask if we could move our session to tomorrow.",
          time: "10:21 AM",
        },
        {
          id: 2,
          sender: "counsellor",
          text: "Good morning, Ama. Yes, tomorrow works for me. What time would be convenient for you?",
          time: "10:28 AM",
        },
        {
          id: 3,
          sender: "student",
          text: "10:00 AM would be perfect.",
          time: "10:35 AM",
        },
        {
          id: 4,
          sender: "student",
          text: "Thank you for today's session.",
          time: "10:42 AM",
        },
      ],
    },

    {
      id: 2,
      name: "Kwame Mensah",
      programme: "BSc Computer Science",
      online: true,
      unread: 0,
      lastMessage: "I'll see you tomorrow.",
      time: "Yesterday",
      initials: "KM",
      messages: [
        {
          id: 1,
          sender: "counsellor",
          text: "Hi Kwame, how have you been feeling since our last session?",
          time: "Yesterday",
        },
        {
          id: 2,
          sender: "student",
          text: "I've been feeling much better.",
          time: "Yesterday",
        },
        {
          id: 3,
          sender: "student",
          text: "I'll see you tomorrow.",
          time: "Yesterday",
        },
      ],
    },

    {
      id: 3,
      name: "Esi Asante",
      programme: "BSc Psychology",
      online: false,
      unread: 1,
      lastMessage: "I appreciate your help.",
      time: "Monday",
      initials: "EA",
      messages: [
        {
          id: 1,
          sender: "student",
          text: "I wanted to thank you for helping me through everything.",
          time: "Monday",
        },
        {
          id: 2,
          sender: "counsellor",
          text: "You're welcome, Esi. Remember that you can reach out whenever you need support.",
          time: "Monday",
        },
        {
          id: 3,
          sender: "student",
          text: "I appreciate your help.",
          time: "Monday",
        },
      ],
    },

    {
      id: 4,
      name: "Adwoa Boateng",
      programme: "BSc Economics",
      online: false,
      unread: 0,
      lastMessage: "See you next week.",
      time: "Sunday",
      initials: "AB",
      messages: [
        {
          id: 1,
          sender: "counsellor",
          text: "How are things going with your study schedule?",
          time: "Sunday",
        },
        {
          id: 2,
          sender: "student",
          text: "It's getting better. I'm trying to follow the plan we discussed.",
          time: "Sunday",
        },
        {
          id: 3,
          sender: "counsellor",
          text: "That's great progress. Keep going one step at a time.",
          time: "Sunday",
        },
      ],
    },

    {
      id: 5,
      name: "Mavis Asare",
      programme: "BSc Political Science",
      online: true,
      unread: 0,
      lastMessage: "That sounds good.",
      time: "Saturday",
      initials: "MA",
      messages: [
        {
          id: 1,
          sender: "student",
          text: "Can we discuss my upcoming exams during our next appointment?",
          time: "Saturday",
        },
        {
          id: 2,
          sender: "counsellor",
          text: "Of course. We can talk through some strategies that may help.",
          time: "Saturday",
        },
        {
          id: 3,
          sender: "student",
          text: "That sounds good.",
          time: "Saturday",
        },
      ],
    },
  ]);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const text = search.toLowerCase();

      return (
        student.name.toLowerCase().includes(text) ||
        student.programme.toLowerCase().includes(text)
      );
    });
  }, [students, search]);

  const openConversation = (student) => {
    setSelectedStudent(student);
     setSidebarOpen(false);

    setStudents((current) =>
      current.map((item) =>
        item.id === student.id
          ? { ...item, unread: 0 }
          : item
      )
    );
  };

  const sendMessage = () => {
    if (!message.trim() || !selectedStudent) {
      return;
    }

    const newMessage = {
      id: Date.now(),
      sender: "counsellor",
      text: message.trim(),
      time: "Now",
    };

    setStudents((current) =>
      current.map((student) =>
        student.id === selectedStudent.id
          ? {
              ...student,
              lastMessage: message.trim(),
              time: "Now",
              messages: [...student.messages, newMessage],
            }
          : student
      )
    );

    setSelectedStudent((current) => ({
      ...current,
      messages: [...current.messages, newMessage],
      lastMessage: message.trim(),
      time: "Now",
    }));

    setMessage("");
  };

  const goBackToList = () => {
    setSelectedStudent(null);
  };

  return (
    <View style={styles.container}>
      {/* DESKTOP SIDEBAR */}
      {!isMobile && sidebarOpen && (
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
              active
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

      {/* MESSAGES */}
      <View
       style={[
       styles.messagesArea,
       isMobile && styles.mobileMessagesArea,
       ]}
      >
        {/* MOBILE CONVERSATION */}
        {isMobile && selectedStudent ? (
          <View style={styles.mobileConversation}>
            <Conversation
              student={selectedStudent}
              message={message}
              setMessage={setMessage}
              sendMessage={sendMessage}
              onBack={goBackToList}
              mobile
            />
          </View>
        ) : (
          <View style={styles.messageLayout}>
            {/* STUDENT LIST */}
            <View
              style={[
                styles.studentList,
                isMobile && styles.mobileStudentList,
              ]}
            >
              {/* MOBILE HEADER */}
              {isMobile && (
                <View style={styles.mobileTopBar}>
                <TouchableOpacity
                  onPress={() => setSidebarOpen((prev) => !prev)}
                >
                 <Ionicons
                    name="menu-outline"
                     size={28}
                    color="#17345F"
                   />
                </TouchableOpacity>

                <Text style={styles.mobileLogo}>
                  Messages
                  </Text>

                 <View style={{ width: 28 }} />
              </View>
              )}

               <View style={styles.listHeader}>
                <View style={styles.listHeaderLeft}>
                  {!isMobile && (
                    <TouchableOpacity
                      onPress={() => setSidebarOpen((prev) => !prev)}
                      style={styles.desktopToggle}
                    >
                      <Ionicons
                        name="menu-outline"
                        size={22}
                        color="#17345F"
                      />
                    </TouchableOpacity>
                  )}

                  <Text style={styles.listTitle}>
                    Messages
                  </Text>
                </View>

                <TouchableOpacity>
                  <Ionicons
                    name="create-outline"
                    size={22}
                    color="#42C4BE"
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.searchBox}>
                <Ionicons
                  name="search-outline"
                  size={18}
                  color="#8A9AAF"
                />

                <TextInput
                  value={search}
                  onChangeText={setSearch}
                  placeholder="Search students"
                  placeholderTextColor="#9AA8B9"
                  style={styles.searchInput}
                />
              </View>

              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.conversationList}
              >
                {filteredStudents.map((student) => (
                  <ConversationItem
                    key={student.id}
                    student={student}
                    selected={
                      selectedStudent?.id === student.id
                    }
                    onPress={() =>
                      openConversation(student)
                    }
                  />
                ))}

                {filteredStudents.length === 0 && (
                  <View style={styles.noResults}>
                    <Ionicons
                      name="search-outline"
                      size={30}
                      color="#A3B0BF"
                    />

                    <Text style={styles.noResultsText}>
                      No students found
                    </Text>
                  </View>
                )}
              </ScrollView>
            </View>

            {/* DESKTOP CONVERSATION */}
            {!isMobile && (
              <View style={styles.conversationArea}>
                {selectedStudent ? (
                  <Conversation
                    student={selectedStudent}
                    message={message}
                    setMessage={setMessage}
                    sendMessage={sendMessage}
                  />
                ) : (
                  <EmptyConversation />
                )}
              </View>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

/* CONVERSATION */

function Conversation({
  student,
  message,
  setMessage,
  sendMessage,
  onBack,
  mobile,
}) {
  return (
    <View style={styles.conversation}>
      {/* HEADER */}
      <View style={styles.conversationHeader}>
        {mobile && (
          <TouchableOpacity
            onPress={onBack}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back-outline"
              size={23}
              color="#17345F"
            />
          </TouchableOpacity>
        )}

        <View style={styles.conversationAvatar}>
          <Text style={styles.avatarInitials}>
            {student.initials}
          </Text>

          {student.online && (
            <View style={styles.onlineDot} />
          )}
        </View>

        <View style={styles.conversationPerson}>
          <Text style={styles.conversationName}>
            {student.name}
          </Text>

          <Text style={styles.conversationStatus}>
            {student.online ? "Online" : "Offline"}
          </Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity>
            <Ionicons
              name="call-outline"
              size={21}
              color="#607794"
            />
          </TouchableOpacity>

          <TouchableOpacity>
            <Ionicons
              name="videocam-outline"
              size={22}
              color="#607794"
            />
          </TouchableOpacity>

          <TouchableOpacity>
            <Ionicons
              name="ellipsis-vertical"
              size={21}
              color="#607794"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* MESSAGES */}
      <ScrollView
        style={styles.messagesScroll}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dateDivider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dateText}>
            Today
          </Text>
          <View style={styles.dividerLine} />
        </View>

        {student.messages.map((item) => (
          <View
            key={item.id}
            style={[
              styles.messageRow,
              item.sender === "counsellor" &&
                styles.myMessageRow,
            ]}
          >
            <View
              style={[
                styles.messageBubble,
                item.sender === "counsellor" &&
                  styles.myMessageBubble,
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  item.sender === "counsellor" &&
                    styles.myMessageText,
                ]}
              >
                {item.text}
              </Text>

              <Text
                style={[
                  styles.messageTime,
                  item.sender === "counsellor" &&
                    styles.myMessageTime,
                ]}
              >
                {item.time}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* INPUT */}
      <View style={styles.inputArea}>
        <TouchableOpacity style={styles.attachButton}>
          <Ionicons
            name="add-outline"
            size={24}
            color="#70819D"
          />
        </TouchableOpacity>

        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Write a message..."
          placeholderTextColor="#9AA8B9"
          style={styles.messageInput}
          multiline
          onSubmitEditing={sendMessage}
        />

        <TouchableOpacity
          style={[
            styles.sendButton,
            !message.trim() && styles.sendButtonDisabled,
          ]}
          onPress={sendMessage}
          disabled={!message.trim()}
        >
          <Ionicons
            name="send"
            size={17}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* CONVERSATION ITEM */

function ConversationItem({
  student,
  selected,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.conversationItem,
        selected && styles.selectedConversation,
      ]}
      onPress={onPress}
    >
      <View style={styles.listAvatar}>
        <Text style={styles.listAvatarText}>
          {student.initials}
        </Text>

        {student.online && (
          <View style={styles.listOnlineDot} />
        )}
      </View>

      <View style={styles.listDetails}>
        <View style={styles.listNameRow}>
          <Text style={styles.listName}>
            {student.name}
          </Text>

          <Text style={styles.listTime}>
            {student.time}
          </Text>
        </View>

        <View style={styles.listMessageRow}>
          <Text
            numberOfLines={1}
            style={[
              styles.lastMessage,
              student.unread > 0 &&
                styles.unreadMessage,
            ]}
          >
            {student.lastMessage}
          </Text>

          {student.unread > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>
                {student.unread}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

/* EMPTY CONVERSATION */

function EmptyConversation() {
  return (
    <View style={styles.emptyConversation}>
      <View style={styles.emptyConversationIcon}>
        <Ionicons
          name="chatbubbles-outline"
          size={38}
          color="#42C4BE"
        />
      </View>

      <Text style={styles.emptyConversationTitle}>
        Select a conversation
      </Text>

      <Text style={styles.emptyConversationText}>
        Choose a student from the list to start communicating.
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
  width: 150,
  height: 60,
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

  messagesArea: {
    flex: 1,
  },

  messageLayout: {
    flex: 1,
    flexDirection: "row",
  },

  /* STUDENT LIST */

  studentList: {
    width: 340,
    backgroundColor: "#FFFFFF",
    borderRightWidth: 1,
    borderRightColor: "#E3EBF0",
  },

  listHeader: {
    height: 78,
    paddingHorizontal: 23,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  listTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#17345F",
  },

  searchBox: {
    height: 44,
    marginHorizontal: 18,
    marginBottom: 13,
    backgroundColor: "#F5F8FA",
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
  },

  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 12,
    color: "#17345F",
    outlineStyle: "none",
  },

  conversationList: {
    paddingBottom: 30,
  },

  conversationItem: {
    minHeight: 78,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    borderLeftWidth: 3,
    borderLeftColor: "transparent",
  },

  selectedConversation: {
    backgroundColor: "#F0FAF9",
    borderLeftColor: "#42C4BE",
  },

  listAvatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#DDF5F3",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  listAvatarText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#329F9B",
  },

  listOnlineDot: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4BCB78",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    right: -1,
    bottom: 1,
  },

  listDetails: {
    flex: 1,
    marginLeft: 12,
  },

  listNameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  listName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#17345F",
  },

  listTime: {
    fontSize: 9,
    color: "#9AA8B9",
  },

  listMessageRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  lastMessage: {
    flex: 1,
    fontSize: 11,
    color: "#8192AA",
  },

  unreadMessage: {
    color: "#526B8C",
    fontWeight: "600",
  },

  unreadBadge: {
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: "#42C4BE",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 5,
  },

  unreadText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "700",
  },

  /* CONVERSATION */

  conversationArea: {
    flex: 1,
    backgroundColor: "#FBFDFD",
  },

  conversation: {
    flex: 1,
  },

  conversationHeader: {
    height: 78,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E3EBF0",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  conversationAvatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#DDF5F3",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  avatarInitials: {
    color: "#329F9B",
    fontSize: 13,
    fontWeight: "700",
  },

  onlineDot: {
    position: "absolute",
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#4BCB78",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    right: -1,
    bottom: 1,
  },

  conversationPerson: {
    marginLeft: 12,
    flex: 1,
  },

  conversationName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#17345F",
  },

  conversationStatus: {
    fontSize: 10,
    color: "#4BCB78",
    marginTop: 3,
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 22,
  },

  backButton: {
    marginRight: 13,
  },

  /* MESSAGE AREA */

  messagesScroll: {
    flex: 1,
  },

  messagesContent: {
    paddingHorizontal: 35,
    paddingVertical: 25,
    paddingBottom: 35,
  },

  dateDivider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E4EBEF",
  },

  dateText: {
    marginHorizontal: 12,
    fontSize: 10,
    color: "#9AA8B9",
  },

  messageRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginBottom: 15,
  },

  myMessageRow: {
    justifyContent: "flex-end",
  },

  messageBubble: {
    maxWidth: "70%",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1E9ED",
    borderRadius: 16,
    borderTopLeftRadius: 4,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },

  myMessageBubble: {
    backgroundColor: "#42C4BE",
    borderColor: "#42C4BE",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 4,
  },

  messageText: {
    fontSize: 13,
    lineHeight: 20,
    color: "#526B8C",
  },

  myMessageText: {
    color: "#FFFFFF",
  },

  messageTime: {
    fontSize: 8,
    color: "#9AA8B9",
    marginTop: 5,
  },

  myMessageTime: {
    color: "#E0F8F6",
    textAlign: "right",
  },

  /* INPUT */

  inputArea: {
    minHeight: 72,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E3EBF0",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingVertical: 12,
    gap: 10,
  },

  attachButton: {
    width: 38,
    height: 38,
    justifyContent: "center",
    alignItems: "center",
  },

  messageInput: {
    flex: 1,
    minHeight: 42,
    maxHeight: 90,
    backgroundColor: "#F5F8FA",
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 12,
    color: "#17345F",
    outlineStyle: "none",
  },

  sendButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#42C4BE",
    justifyContent: "center",
    alignItems: "center",
  },

  sendButtonDisabled: {
    backgroundColor: "#B9DAD8",
  },

  /* EMPTY */

  emptyConversation: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },

  emptyConversationIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#EAF9F7",
    justifyContent: "center",
    alignItems: "center",
  },

  emptyConversationTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#17345F",
    marginTop: 17,
  },

  emptyConversationText: {
    fontSize: 12,
    color: "#8192AA",
    textAlign: "center",
    marginTop: 7,
    maxWidth: 300,
  },

  /* MOBILE */

  mobileStudentList: {
    width: "100%",
    borderRightWidth: 0,
  },

  mobileTopBar: {
    height: 70,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E3EBF0",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },

  mobileLogo: {
    fontSize: 20,
    fontWeight: "700",
    color: "#17345F",
  },

  mobileConversation: {
  flex: 1,
  width: "100%",
  backgroundColor: "#FBFDFD",
  },

  noResults: {
    alignItems: "center",
    paddingTop: 60,
  },

  noResultsText: {
    fontSize: 12,
    color: "#8192AA",
    marginTop: 10,
  },

  mobileMessagesArea: {
  width: "100%",
  flex: 1,
},

listHeaderLeft: {
  flexDirection: "row",
  alignItems: "center",
  gap: 12,
},

desktopToggle: {
  width: 34,
  height: 34,
  justifyContent: "center",
  alignItems: "center",
},
});