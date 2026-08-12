import React, { useState } from "react";

import LandingScreen from "./screens/auth/landingscreen";
import LoginScreen from "./screens/auth/LoginScreen";
import SignupScreen from "./screens/auth/SignupScreen";
import ForgotPasswordScreen from "./screens/auth/ForgotPasswordScreen";
import DashboardScreen from "./screens/student/Dashboard";
import TherapistsScreen from "./screens/student/Therapists";


export default function App() {
  const [screen, setScreen] = useState("landing");

  // LANDING PAGE
  if (screen === "landing") {
    return (
      <LandingScreen
        onLogin={() => setScreen("login")}
        onSignup={() => setScreen("signup")}
      />
    );
  }

  // LOGIN PAGE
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

  // SIGN UP PAGE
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
    />
  );
}


  return null;
}