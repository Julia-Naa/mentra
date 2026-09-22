const { verifyAccessToken } = require("../lib/jwt");

// Tracks how many live sockets each user currently has open (a user can have
// more than one — multiple tabs/devices — so we refcount rather than using
// a plain Set) to answer "is this user online" for conversation lists.
const connectionCounts = new Map();

function isUserOnline(userId) {
  return (connectionCounts.get(userId) || 0) > 0;
}

function initSockets(io) {
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) throw new Error("No token");
      const payload = verifyAccessToken(token);
      socket.user = { id: payload.id, role: payload.role };
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.user.id;
    socket.join(`user:${userId}`);
    connectionCounts.set(userId, (connectionCounts.get(userId) || 0) + 1);

    socket.on("disconnect", () => {
      const remaining = (connectionCounts.get(userId) || 1) - 1;
      if (remaining <= 0) connectionCounts.delete(userId);
      else connectionCounts.set(userId, remaining);
    });
  });
}

module.exports = { initSockets, isUserOnline };
