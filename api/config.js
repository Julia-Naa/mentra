import Constants from "expo-constants";
import { Platform } from "react-native";

// A deployed web build (Vercel/Netlify) needs to point at a real hosted
// backend, not localhost. Set EXPO_PUBLIC_API_URL at build time for that —
// Expo inlines any env var prefixed EXPO_PUBLIC_ into the client bundle.
// Local dev (web or native) falls back to localhost/LAN-IP as before.
function resolveBaseUrl() {
  if (process.env.EXPO_PUBLIC_API_URL) return process.env.EXPO_PUBLIC_API_URL;

  // On web in dev, the Expo dev server and the app share an origin, so
  // localhost works. On a physical device/emulator via Expo Go, localhost
  // means the device itself — we need the dev machine's LAN IP, which Expo
  // exposes as the host half of `hostUri` (e.g. "192.168.1.23:8081").
  if (Platform.OS === "web") return "http://localhost:5000";

  const hostUri = Constants.expoConfig?.hostUri || Constants.expoGoConfig?.debuggerHost;
  const host = hostUri ? hostUri.split(":")[0] : "localhost";
  return `http://${host}:5000`;
}

export const BASE_URL = resolveBaseUrl();
