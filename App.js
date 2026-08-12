import React, { useState } from "react";

import LandingScreen from "./screens/auth/landingscreen";
import LoginScreen from "./screens/auth/LoginScreen";
import SignupScreen from "./screens/auth/SignupScreen";
import ForgotPasswordScreen from "./screens/auth/ForgotPasswordScreen";
import DashboardScreen from "./screens/student/Dashboard";
import TherapistsScreen from "./screens/student/Therapists";
import TherapistProfile from "./screens/student/TherapistProfile";
import BookAppointment from "./screens/student/BookAppointment";

export default function App() {
  const [screen, setScreen] = useState("landing");
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  

  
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
        console.log("Appointment confirmed:", appointment);

       
      }}
    />
  );
}

  return null;
}