import React, { useState } from "react";

import LandingScreen from "./screens/auth/landingscreen";
import LoginScreen from "./screens/auth/LoginScreen";
import SignupScreen from "./screens/auth/SignupScreen";
import ForgotPasswordScreen from "./screens/auth/ForgotPasswordScreen";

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
import CounsellorMessages from "./screens/counsellor/CounsellorMessages";
import CounsellorAvailability from "./screens/counsellor/CounsellorAvailability";
import CounsellorSettings from "./screens/counsellor/CounsellorSettings";
import CounsellorProfile from "./screens/counsellor/CounsellorProfile";
import CounsellorAppointmentDetails from "./screens/counsellor/CounsellorAppointmentDetails";
import CounsellorNotifications from "./screens/counsellor/CounsellorNotifications";

export default function App() {
  const [screen, setScreen] = useState("dashboard");
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [selectedCounsellorAppointment, setSelectedCounsellorAppointment] =
  useState(null);
  const [counsellorNotificationCount, setCounsellorNotificationCount] =
  useState(3);
  const [studentNotifications, setStudentNotifications] = useState([]);
  const [appointments, setAppointments] = useState([
  {
    id: 1,
    student: "Ama Owusu",
    date: "Today",
    time: "10:00 AM",
    type: "Individual Counselling",
    mode: "Video Session",
    status: "Confirmed",
  },
  {
    id: 2,
    student: "Kwame Mensah",
    date: "Today",
    time: "12:30 PM",
    type: "Academic Support",
    mode: "Video Session",
    status: "Confirmed",
  },
  {
    id: 3,
    student: "Esi Asante",
    date: "Tomorrow",
    time: "9:00 AM",
    type: "Personal Counselling",
    mode: "In-Person",
    status: "Confirmed",
  },
  {
    id: 4,
    student: "Nana Yaa",
    date: "Tomorrow",
    time: "2:00 PM",
    type: "Academic Support",
    mode: "Video Session",
    status: "Pending",
  },
]);

  
  const updateAppointmentStatus = (appointmentId, newStatus) => {
  setAppointments((currentAppointments) =>
    currentAppointments.map((appointment) =>
      appointment.id === appointmentId
        ? {
            ...appointment,
            status: newStatus,
          }
        : appointment
    )
  );

  const appointment = appointments.find(
    (item) => item.id === appointmentId
  );

  if (!appointment) return;

  const isConfirmed = newStatus === "Confirmed";

  const newNotification = {
    id: Date.now(),
    type: "appointment",
    title: isConfirmed
      ? "Appointment Confirmed"
      : "Appointment Declined",
    message: isConfirmed
      ? `Your counselling appointment on ${appointment.date} at ${appointment.time} has been confirmed.`
      : `Your counselling appointment on ${appointment.date} at ${appointment.time} has been declined.`,
    time: "Just now",
    unread: true,
  };

  setStudentNotifications((currentNotifications) => [
    newNotification,
    ...currentNotifications,
  ]);
};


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
        onHome={() => setScreen("landing")}
        onForgotPassword={() => setScreen("forgotPassword")}
        onLogin={() => setScreen("dashboard")}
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
      onLogout={() => setScreen("login")}
      onTherapists={() => setScreen("therapists")}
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
      onDashboard={() => setScreen("dashboard")}
      onAppointments={() => setScreen("appointments")}
      onMessages={() => setScreen("messages")}
      onResources={() => setScreen("resources")}
      onProfile={() => setScreen("profile")}
      onLogout={() => setScreen("login")}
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
      onBookAppointment={() => {
        setScreen("book-appointment");
      }}
      onMessage={() => {
        console.log("Message therapist clicked");
      }}
    />
  );
}

if (screen === "book-appointment") {
  return (
    <BookAppointment
      therapist={selectedTherapist}
      onBack={() => setScreen("therapist-profile")}
      onConfirm={(appointment) => {
  const newAppointment = {
    ...appointment,
    status: "confirmed",
  };

  setAppointments((prev) => [
    ...prev,
    newAppointment,
  ]);

  setSelectedAppointment(newAppointment);
  setScreen("appointment-confirmation");
}}
       
      
    />
  );
}


if (screen === "appointment-confirmation") {
  return (
    <AppointmentConfirmation
      appointment={selectedAppointment}
      onViewAppointments={() => {
        setScreen("appointments");
      }}
      onDashboard={() => {
        setScreen("dashboard");
      }}
    />
  );
}

if (screen === "appointments") {
  return (
    <Appointments
      appointments={appointments}
      onDashboard={() => setScreen("dashboard")}
      onTherapists={() => setScreen("therapists")}
      onMessages={() => setScreen("messages")}
      onResources={() => setScreen("resources")}
      onProfile={() => setScreen("profile")}
      onLogout={() => setScreen("login")}
      onViewAppointment={(appointment) => {
        console.log("Appointment selected:", appointment);
      }}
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
      onLogout={() => setScreen("login")}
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
      onLogout={() => setScreen("login")}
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
      onLogout={() => setScreen("login")}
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
      onLogout={() => setScreen("login")}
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
      onLogout={() => setScreen("login")}
      onNotifications={() => setScreen("notifications")}
    />
  );
}

if (screen === "notifications") {
  return (
    <Notifications
      notifications={studentNotifications}
      onBack={() => setScreen("dashboard")}
      onAppointments={() => setScreen("appointments")}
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
      onLogout={() => setScreen("login")}
      onNotifications={() => setScreen("counsellor-notifications")}
    />
  );
}


if (screen === "counsellor-appointments") {
  return (
    <CounsellorAppointments
      appointments={appointments}
      onUpdateStatus={updateAppointmentStatus}
      onDashboard={() => setScreen("counsellor-dashboard")}
      onStudents={() => setScreen("counsellor-students")}
      onMessages={() => setScreen("counsellor-messages")}
      onAvailability={() => setScreen("counsellor-availability")}
      onProfile={() => setScreen("counsellor-profile")}
      onSettings={() => setScreen("counsellor-settings")}
      onLogout={() => setScreen("login")}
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
      onLogout={() => setScreen("login")}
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
      onLogout={() => setScreen("login")}
    />
  );
}

if (screen === "counsellor-availability") {
  return (
    <CounsellorAvailability
      onDashboard={() =>
        setScreen("counsellor-dashboard")
}
      onAppointments={() =>
        setScreen("counsellor-appointments")
      }
      onStudents={() =>
        setScreen("counsellor-students")
      }
      onMessages={() =>
        setScreen("counsellor-messages")
      }
      onProfile={() =>
        setScreen("counsellor-profile")
      }
      onSettings={() =>
        setScreen("counsellor-settings")
      }
      onLogout={() =>
        setScreen("login")
      }
    />
  );
}


if (screen === "counsellor-settings") {
  return (
    <CounsellorSettings
      onDashboard={() =>
        setScreen("counsellor-dashboard")
      }
      onAppointments={() =>
        setScreen("counsellor-appointments")
      }
      onStudents={() =>
        setScreen("counsellor-students")
      }
      onMessages={() =>
        setScreen("counsellor-messages")
      }
      onAvailability={() =>
        setScreen("counsellor-availability")
      }
      onProfile={() =>
        setScreen("counsellor-profile")
      }
      onLogout={() =>
        setScreen("login")
      }
    />
  );
}

if (screen === "counsellor-profile") {
  return (
    <CounsellorProfile
      onDashboard={() =>
        setScreen("counsellor-dashboard")
      }
      onAppointments={() =>
        setScreen("counsellor-appointments")
      }
      onStudents={() =>
        setScreen("counsellor-students")
      }
      onMessages={() =>
        setScreen("counsellor-messages")
      }
      onAvailability={() =>
        setScreen("counsellor-availability")
      }
      onSettings={() =>
        setScreen("counsellor-settings")
      }
      onLogout={() =>
        setScreen("login")
      }
    />
  );
}

if (screen === "counsellor-appointment-details") {
  return (
    <CounsellorAppointmentDetails
      appointment={selectedCounsellorAppointment}

      onBack={() =>
        setScreen("counsellor-appointments")
      }

      onAccept={() => {
        updateAppointmentStatus(
          selectedCounsellorAppointment.id,
          "Confirmed"
        );

        setSelectedCounsellorAppointment({
          ...selectedCounsellorAppointment,
          status: "Confirmed",
        });

        setScreen("counsellor-appointments");
      }}

      onDecline={() => {
        updateAppointmentStatus(
          selectedCounsellorAppointment.id,
          "Declined"
        );

        setSelectedCounsellorAppointment({
          ...selectedCounsellorAppointment,
          status: "Declined",
        });

        setScreen("counsellor-appointments");
      }}

      onMessage={() => {
        setScreen("counsellor-messages");
      }}
    />
  );
}


if (screen === "counsellor-notifications") {
  return (
    <CounsellorNotifications
      onBack={() => setScreen("counsellor-dashboard")}

      onAppointments={() =>
        setScreen("counsellor-appointments")
      }

      onMessages={() =>
        setScreen("counsellor-messages")
      }
    />
  );
}


  return null;
}