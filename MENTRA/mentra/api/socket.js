import { io } from "socket.io-client";
import { BASE_URL } from "./config";

let socket = null;
const messageListeners = new Set();
const notificationListeners = new Set();

export function connectSocket(token) {
  if (socket) socket.disconnect();

  socket = io(BASE_URL, { auth: { token } });
  socket.on("message:new", (message) => messageListeners.forEach((cb) => cb(message)));
  socket.on("notification:new", (notification) => notificationListeners.forEach((cb) => cb(notification)));
  return socket;
}

export function disconnectSocket() {
  if (socket) socket.disconnect();
  socket = null;
}

export function onMessage(callback) {
  messageListeners.add(callback);
  return () => messageListeners.delete(callback);
}

export function onNotification(callback) {
  notificationListeners.add(callback);
  return () => notificationListeners.delete(callback);
}
