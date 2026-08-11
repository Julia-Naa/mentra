import React, { useState } from "react";

import LandingScreen from "./screens/auth/landingscreen";
import LoginScreen from "./screens/auth/LoginScreen";
import SignupScreen from "./screens/auth/SignupScreen";
import ForgotPasswordScreen from "./screens/auth/ForgotPasswordScreen";
import DashboardScreen from "./screens/student/Dashboard";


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
      onTherapists={() => console.log("Therapists")}
      onAppointments={() => console.log("Appointments")}
      onMessages={() => console.log("Messages")}
      onResources={() => console.log("Resources")}
      onProfile={() => console.log("Profile")}
    />
  );
}

  return null;
}