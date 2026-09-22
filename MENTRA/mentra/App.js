import React, { useState, useEffect, useRef } from "react";
import { View, ActivityIndicator } from "react-native";

import { AuthProvider, useAuth } from "./context/AuthContext";

import LandingScreen from "./screens/auth/landingscreen";
import LoginScreen from "./screens/auth/LoginScreen";
import SignupScreen from "./screens/auth/SignupScreen";
import CounsellorSignupScreen from "./screens/auth/CounsellorSignupScreen";
import AdminSignupScreen from "./screens/auth/AdminSignupScreen";
import ForgotPasswordScreen from "./screens/auth/ForgotPasswordScreen";
import AdminDashboard from "./screens/admin/AdminDashboard";

import DashboardScreen from "./screens/student/Dashboard";
import TherapistsScreen from "./screens/student/Therapists";
import TherapistProfile from "./screens/student/TherapistProfile";
import BookAppointment from "./screens/student/BookAppointment";
import AppointmentConfirmation from "./screens/student/AppointmentConfirmation";
import Appointments from "./screens/student/Appointments";
import Messages from "./screens/student/Messages";
import Resources from "./screens/student/Resources";
import MoodTracker from "./screens/student/MoodTracker";
import Profile from "./screens/student/Profile";
import Settings from "./screens/student/settings";
import Notifications from "./screens/student/Notifications";

import CounsellorDashboard from "./screens/counsellor/CounsellorDashboard";
import CounsellorAppointments from "./screens/counsellor/CounsellorAppointments";
import CounsellorStudents from "./screens/counsellor/CounsellorStudents";
import StudentDetail from "./screens/counsellor/StudentDetail";
import CounsellorMessages from "./screens/counsellor/CounsellorMessages";
import CounsellorAvailability from "./screens/counsellor/CounsellorAvailability";
import CounsellorSettings from "./screens/counsellor/CounsellorSettings";
import CounsellorProfile from "./screens/counsellor/CounsellorProfile";
import CounsellorAppointmentDetails from "./screens/counsellor/CounsellorAppointmentDetails";
import CounsellorNotifications from "./screens/counsellor/CounsellorNotifications";

function LoadingSplash() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#F8FCFC" }}>
      <ActivityIndicator size="large" color="#4CC9C0" />
    </View>
  );
}

function AppShell() {
  const { user, loading, logout } = useAuth();
  const [screen, setScreen] = useState(null);
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [selectedCounsellorAppointment, setSelectedCounsellorAppointment] = useState(null);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [pendingTherapistSearch, setPendingTherapistSearch] = useState("");

  // Only auto-navigate on an actual sign-in/sign-out transition (user id
  // changes), not on every user object update (e.g. a profile edit calling
  // setUser) — otherwise editing your profile would bounce you to the
  // dashboard.
  const prevUserId = useRef(null);
  useEffect(() => {
    if (loading) return;
    if (user && prevUserId.current !== user.id) {
      setScreen(
        user.role === "THERAPIST" ? "counsellor-dashboard" : user.role === "ADMIN" ? "admin-dashboard" : "dashboard"
      );
    } else if (!user) {
      setScreen("landing");
    }
    prevUserId.current = user?.id ?? null;
  }, [loading, user]);

  const handleLogout = () => {
    logout();
  };

  if (loading || screen === null) {
    return <LoadingSplash />;
  }

  if (screen === "landing") {
    return (
      <LandingScreen
        onLogin={() => setScreen("login")}
        onSignup={() => setScreen("signup")}
      />
    );
  }

  if (screen === "login") {
    return (
      <LoginScreen
        onSignup={() => setScreen("signup")}
        onCounsellorSignup={() => setScreen("counsellor-signup")}
        onAdminSignup={() => setScreen("admin-signup")}
        onHome={() => setScreen("landing")}
        onForgotPassword={() => setScreen("forgotPassword")}
        onLogin={() => {}}
      />
    );
  }

  if (screen === "signup") {
    return (
      <SignupScreen
        onLogin={() => setScreen("login")}
        onHome={() => setScreen("landing")}
      />
    );
  }

  if (screen === "counsellor-signup") {
    return (
      <CounsellorSignupScreen
        onLogin={() => setScreen("login")}
        onHome={() => setScreen("landing")}
      />
    );
  }

  if (screen === "admin-signup") {
    return (
      <AdminSignupScreen
        onLogin={() => setScreen("login")}
        onHome={() => setScreen("landing")}
      />
    );
  }

  if (screen === "admin-dashboard") {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  if (screen === "forgotPassword") {
    return (
      <ForgotPasswordScreen
        onLogin={() => setScreen("login")}
        onHome={() => setScreen("landing")}
      />
    );
  }

  if (screen === "dashboard") {
    return (
      <DashboardScreen
        onLogout={handleLogout}
        onTherapists={() => setScreen("therapists")}
        onSearchTherapists={(query) => {
          setPendingTherapistSearch(query);
          setScreen("therapists");
        }}
        onAppointments={() => setScreen("appointments")}
        onMessages={() => setScreen("messages")}
        onResources={() => setScreen("resources")}
        onProfile={() => setScreen("profile")}
        onViewProfile={(therapist) => {
          setSelectedTherapist(therapist);
          setScreen("therapist-profile");
        }}
        onBookAppointment={(therapist) => {
          setSelectedTherapist(therapist);
          setScreen("book-appointment");
        }}
        onMoodTracker={() => setScreen("moodTracker")}
        onSettings={() => setScreen("settings")}
        onNotifications={() => setScreen("notifications")}
      />
    );
  }

  if (screen === "therapists") {
    return (
      <TherapistsScreen
        initialSearch={pendingTherapistSearch}
        onDashboard={() => setScreen("dashboard")}
        onAppointments={() => setScreen("appointments")}
        onMessages={() => setScreen("messages")}
        onResources={() => setScreen("resources")}
        onProfile={() => setScreen("profile")}
        onLogout={handleLogout}
        onViewProfile={(therapist) => {
          setSelectedTherapist(therapist);
          setScreen("therapist-profile");
        }}
        onBookAppointment={(therapist) => {
          setSelectedTherapist(therapist);
          setScreen("book-appointment");
        }}
        onMoodTracker={() => setScreen("moodTracker")}
        onSettings={() => setScreen("settings")}
        onNotifications={() => setScreen("notifications")}
      />
    );
  }

  if (screen === "therapist-profile") {
    return (
      <TherapistProfile
        therapist={selectedTherapist}
        onBack={() => setScreen("therapists")}
        onBookAppointment={() => setScreen("book-appointment")}
        onMessage={() => setScreen("messages")}
        onDashboard={() => setScreen("dashboard")}
        onAppointments={() => setScreen("appointments")}
        onResources={() => setScreen("resources")}
        onMoodTracker={() => setScreen("moodTracker")}
        onProfile={() => setScreen("profile")}
        onSettings={() => setScreen("settings")}
        onNotifications={() => setScreen("notifications")}
        onLogout={handleLogout}
      />
    );
  }

  if (screen === "book-appointment") {
    return (
      <BookAppointment
        therapist={selectedTherapist}
        onBack={() => setScreen("therapist-profile")}
        onConfirm={(appointment) => {
          setSelectedAppointment(appointment);
          setScreen("appointment-confirmation");
        }}
        onDashboard={() => setScreen("dashboard")}
        onMessages={() => setScreen("messages")}
        onResources={() => setScreen("resources")}
        onMoodTracker={() => setScreen("moodTracker")}
        onProfile={() => setScreen("profile")}
        onSettings={() => setScreen("settings")}
        onNotifications={() => setScreen("notifications")}
        onLogout={handleLogout}
      />
    );
  }

  if (screen === "appointment-confirmation") {
    return (
      <AppointmentConfirmation
        appointment={selectedAppointment}
        onViewAppointments={() => setScreen("appointments")}
        onDashboard={() => setScreen("dashboard")}
        onTherapists={() => setScreen("therapists")}
        onMessages={() => setScreen("messages")}
        onResources={() => setScreen("resources")}
        onMoodTracker={() => setScreen("moodTracker")}
        onProfile={() => setScreen("profile")}
        onSettings={() => setScreen("settings")}
        onLogout={handleLogout}
      />
    );
  }

  if (screen === "appointments") {
    return (
      <Appointments
        onDashboard={() => setScreen("dashboard")}
        onTherapists={() => setScreen("therapists")}
        onMessages={() => setScreen("messages")}
        onResources={() => setScreen("resources")}
        onProfile={() => setScreen("profile")}
        onLogout={handleLogout}
        onMoodTracker={() => setScreen("moodTracker")}
        onSettings={() => setScreen("settings")}
      />
    );
  }

  if (screen === "messages") {
    return (
      <Messages
        onDashboard={() => setScreen("dashboard")}
        onTherapists={() => setScreen("therapists")}
        onAppointments={() => setScreen("appointments")}
        onResources={() => setScreen("resources")}
        onProfile={() => setScreen("profile")}
        onLogout={handleLogout}
        onMoodTracker={() => setScreen("moodTracker")}
        onSettings={() => setScreen("settings")}
      />
    );
  }

  if (screen === "resources") {
    return (
      <Resources
        onDashboard={() => setScreen("dashboard")}
        onTherapists={() => setScreen("therapists")}
        onAppointments={() => setScreen("appointments")}
        onMessages={() => setScreen("messages")}
        onProfile={() => setScreen("profile")}
        onLogout={handleLogout}
        onMoodTracker={() => setScreen("moodTracker")}
        onSettings={() => setScreen("settings")}
        onNotifications={() => setScreen("notifications")}
      />
    );
  }

  if (screen === "moodTracker") {
    return (
      <MoodTracker
        onDashboard={() => setScreen("dashboard")}
        onTherapists={() => setScreen("therapists")}
        onAppointments={() => setScreen("appointments")}
        onMessages={() => setScreen("messages")}
        onResources={() => setScreen("resources")}
        onProfile={() => setScreen("profile")}
        onLogout={handleLogout}
        onSettings={() => setScreen("settings")}
        onNotifications={() => setScreen("notifications")}
      />
    );
  }

  if (screen === "profile") {
    return (
      <Profile
        onDashboard={() => setScreen("dashboard")}
        onTherapists={() => setScreen("therapists")}
        onAppointments={() => setScreen("appointments")}
        onMessages={() => setScreen("messages")}
        onResources={() => setScreen("resources")}
        onMoodTracker={() => setScreen("moodTracker")}
        onLogout={handleLogout}
        onSettings={() => setScreen("settings")}
        onNotifications={() => setScreen("notifications")}
      />
    );
  }

  if (screen === "settings") {
    return (
      <Settings
        onDashboard={() => setScreen("dashboard")}
        onTherapists={() => setScreen("therapists")}
        onAppointments={() => setScreen("appointments")}
        onMessages={() => setScreen("messages")}
        onResources={() => setScreen("resources")}
        onMoodTracker={() => setScreen("moodTracker")}
        onProfile={() => setScreen("profile")}
        onLogout={handleLogout}
        onNotifications={() => setScreen("notifications")}
      />
    );
  }

  if (screen === "notifications") {
    return (
      <Notifications
        onBack={() => setScreen("dashboard")}
        onAppointments={() => setScreen("appointments")}
        onMessages={() => setScreen("messages")}
      />
    );
  }

  if (screen === "counsellor-dashboard") {
    return (
      <CounsellorDashboard
        onAppointments={() => setScreen("counsellor-appointments")}
        onStudents={() => setScreen("counsellor-students")}
        onMessages={() => setScreen("counsellor-messages")}
        onAvailability={() => setScreen("counsellor-availability")}
        onProfile={() => setScreen("counsellor-profile")}
        onSettings={() => setScreen("counsellor-settings")}
        onLogout={handleLogout}
        onNotifications={() => setScreen("counsellor-notifications")}
        onViewDetails={(appointment) => {
          setSelectedCounsellorAppointment(appointment);
          setScreen("counsellor-appointment-details");
        }}
      />
    );
  }

  if (screen === "counsellor-appointments") {
    return (
      <CounsellorAppointments
        onDashboard={() => setScreen("counsellor-dashboard")}
        onStudents={() => setScreen("counsellor-students")}
        onMessages={() => setScreen("counsellor-messages")}
        onAvailability={() => setScreen("counsellor-availability")}
        onProfile={() => setScreen("counsellor-profile")}
        onSettings={() => setScreen("counsellor-settings")}
        onLogout={handleLogout}
        onViewDetails={(appointment) => {
          setSelectedCounsellorAppointment(appointment);
          setScreen("counsellor-appointment-details");
        }}
        onNotifications={() => setScreen("counsellor-notifications")}
      />
    );
  }

  if (screen === "counsellor-students") {
    return (
      <CounsellorStudents
        onDashboard={() => setScreen("counsellor-dashboard")}
        onAppointments={() => setScreen("counsellor-appointments")}
        onMessages={() => setScreen("counsellor-messages")}
        onAvailability={() => setScreen("counsellor-availability")}
        onProfile={() => setScreen("counsellor-profile")}
        onSettings={() => setScreen("counsellor-settings")}
        onLogout={handleLogout}
        onNotifications={() => setScreen("counsellor-notifications")}
        onViewStudent={(id) => {
          setSelectedStudentId(id);
          setScreen("counsellor-student-detail");
        }}
      />
    );
  }

  if (screen === "counsellor-student-detail") {
    return (
      <StudentDetail
        studentId={selectedStudentId}
        onBack={() => setScreen("counsellor-students")}
        onDashboard={() => setScreen("counsellor-dashboard")}
        onAppointments={() => setScreen("counsellor-appointments")}
        onStudents={() => setScreen("counsellor-students")}
        onMessages={() => setScreen("counsellor-messages")}
        onAvailability={() => setScreen("counsellor-availability")}
        onProfile={() => setScreen("counsellor-profile")}
        onSettings={() => setScreen("counsellor-settings")}
        onLogout={handleLogout}
        onNotifications={() => setScreen("counsellor-notifications")}
      />
    );
  }

  if (screen === "counsellor-messages") {
    return (
      <CounsellorMessages
        onDashboard={() => setScreen("counsellor-dashboard")}
        onAppointments={() => setScreen("counsellor-appointments")}
        onStudents={() => setScreen("counsellor-students")}
        onAvailability={() => setScreen("counsellor-availability")}
        onProfile={() => setScreen("counsellor-profile")}
        onSettings={() => setScreen("counsellor-settings")}
        onLogout={handleLogout}
        onViewStudent={(id) => {
          setSelectedStudentId(id);
          setScreen("counsellor-student-detail");
        }}
      />
    );
  }

  if (screen === "counsellor-availability") {
    return (
      <CounsellorAvailability
        onDashboard={() => setScreen("counsellor-dashboard")}
        onAppointments={() => setScreen("counsellor-appointments")}
        onStudents={() => setScreen("counsellor-students")}
        onMessages={() => setScreen("counsellor-messages")}
        onProfile={() => setScreen("counsellor-profile")}
        onSettings={() => setScreen("counsellor-settings")}
        onLogout={handleLogout}
        onNotifications={() => setScreen("counsellor-notifications")}
      />
    );
  }

  if (screen === "counsellor-settings") {
    return (
      <CounsellorSettings
        onDashboard={() => setScreen("counsellor-dashboard")}
        onAppointments={() => setScreen("counsellor-appointments")}
        onStudents={() => setScreen("counsellor-students")}
        onMessages={() => setScreen("counsellor-messages")}
        onAvailability={() => setScreen("counsellor-availability")}
        onProfile={() => setScreen("counsellor-profile")}
        onLogout={handleLogout}
        onNotifications={() => setScreen("counsellor-notifications")}
      />
    );
  }

  if (screen === "counsellor-profile") {
    return (
      <CounsellorProfile
        onDashboard={() => setScreen("counsellor-dashboard")}
        onAppointments={() => setScreen("counsellor-appointments")}
        onStudents={() => setScreen("counsellor-students")}
        onMessages={() => setScreen("counsellor-messages")}
        onAvailability={() => setScreen("counsellor-availability")}
        onSettings={() => setScreen("counsellor-settings")}
        onLogout={handleLogout}
        onNotifications={() => setScreen("counsellor-notifications")}
      />
    );
  }

  if (screen === "counsellor-appointment-details") {
    return (
      <CounsellorAppointmentDetails
        appointment={selectedCounsellorAppointment}
        onBack={() => setScreen("counsellor-appointments")}
        onResponded={(updatedAppointment) => {
          setSelectedCounsellorAppointment(updatedAppointment);
          setScreen("counsellor-appointments");
        }}
        onMessage={() => setScreen("counsellor-messages")}
      />
    );
  }

  if (screen === "counsellor-notifications") {
    return (
      <CounsellorNotifications
        onBack={() => setScreen("counsellor-dashboard")}
        onAppointments={() => setScreen("counsellor-appointments")}
        onMessages={() => setScreen("counsellor-messages")}
      />
    );
  }

  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
