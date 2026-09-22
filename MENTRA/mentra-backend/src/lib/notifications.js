const prisma = require("../prisma/client");

/**
 * Writes a Notification row and pushes it live to the user's socket room.
 * `io` is optional so this can be unit-tested/called without a live socket
 * server; pass req.app.get("io") from controllers.
 */
async function createNotification(io, userId, type, title, message, metadata) {
  const notification = await prisma.notification.create({
    data: { userId, type, title, message, metadata: metadata ?? undefined },
  });

  if (io) {
    io.to(`user:${userId}`).emit("notification:new", notification);
  }

  return notification;
}

module.exports = { createNotification };
