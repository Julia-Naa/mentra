import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

// expo-secure-store has no web support at all, but `expo start --web` is the
// fastest inner loop for iterating on these screens — fall back to
// localStorage there so the same AuthContext code works on both.
const isWeb = Platform.OS === "web";

export async function getToken(key) {
  if (isWeb) return window.localStorage.getItem(key);
  return SecureStore.getItemAsync(key);
}

export async function setToken(key, value) {
  if (isWeb) {
    window.localStorage.setItem(key, value);
    return;
  }
  return SecureStore.setItemAsync(key, value);
}

export async function deleteToken(key) {
  if (isWeb) {
    window.localStorage.removeItem(key);
    return;
  }
  return SecureStore.deleteItemAsync(key);
}
