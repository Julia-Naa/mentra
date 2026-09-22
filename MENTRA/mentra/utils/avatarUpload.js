import { Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { apiUpload } from "../api/client";

// Picks an image and uploads it to POST /profile/avatar, returning the
// updated user on success or null if the user cancelled the picker.
// Shared by the student and counsellor Profile screens.
export async function pickAndUploadAvatar() {
  if (Platform.OS !== "web") {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      throw new Error("Photo library permission is required to change your photo.");
    }
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 0.8,
    allowsEditing: true,
    aspect: [1, 1],
  });

  if (result.canceled || !result.assets?.length) return null;
  const asset = result.assets[0];

  const formData = new FormData();
  if (Platform.OS === "web") {
    const fileResponse = await fetch(asset.uri);
    const blob = await fileResponse.blob();
    formData.append("avatar", blob, asset.fileName || "avatar.jpg");
  } else {
    formData.append("avatar", {
      uri: asset.uri,
      name: asset.fileName || "avatar.jpg",
      type: asset.mimeType || "image/jpeg",
    });
  }

  const { user } = await apiUpload("/profile/avatar", formData);
  return user;
}
