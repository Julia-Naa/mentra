const prisma = require("../prisma/client");

async function list(req, res) {
  const notifications = await prisma.notification.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  return res.json({ notifications });
}

async function unreadCount(req, res) {
  const count = await prisma.notification.count({ where: { userId: req.user.id, read: false } });
  return res.json({ count });
}

async function markRead(req, res) {
  const { id } = req.params;
  const notification = await prisma.notification.findUnique({ where: { id } });
  if (!notification || notification.userId !== req.user.id) {
    return res.status(404).json({ error: "Notification not found" });
  }
  const updated = await prisma.notification.update({ where: { id }, data: { read: true } });
  return res.json({ notification: updated });
}

async function markAllRead(req, res) {
  await prisma.notification.updateMany({ where: { userId: req.user.id, read: false }, data: { read: true } });
  return res.json({ success: true });
}

module.exports = { list, unreadCount, markRead, markAllRead };
