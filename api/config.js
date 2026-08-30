import Constants from "expo-constants";
import { Platform } from "react-native";

// On web, the dev server and the app share an origin, so localhost works.
// On a physical device/emulator via Expo Go, localhost means the device
// itself — we need the dev machine's LAN IP, which Expo exposes as the host
// half of `hostUri` (e.g. "192.168.1.23:8081").
function resolveBaseUrl() {
  if (Platform.OS === "web") return "http://localhost:5000";

  const hostUri = Constants.expoConfig?.hostUri || Constants.expoGoConfig?.debuggerHost;
  const host = hostUri ? hostUri.split(":")[0] : "localhost";
  return `http://${host}:5000`;
}

export const BASE_URL = resolveBaseUrl();
