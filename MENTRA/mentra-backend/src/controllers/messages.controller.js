const prisma = require("../prisma/client");
const { createNotification } = require("../lib/notifications");
const { isUserOnline } = require("../sockets");

async function conversations(req, res) {
  let partners;

  if (req.user.role === "STUDENT") {
    partners = await prisma.user.findMany({ where: { role: "THERAPIST" }, select: { id: true, name: true, title: true } });
  } else {
    const [fromAppointments, fromMessages] = await Promise.all([
      prisma.appointment.findMany({
        where: { therapistId: req.user.id },
        select: { student: { select: { id: true, name: true } } },
        distinct: ["studentId"],
      }),
      prisma.message.findMany({
        where: { OR: [{ senderId: req.user.id }, { receiverId: req.user.id }] },
        select: { senderId: true, receiverId: true },
      }),
    ]);

    const partnerIds = new Set(fromAppointments.map((a) => a.student.id));
    fromMessages.forEach((m) => {
      partnerIds.add(m.senderId === req.user.id ? m.receiverId : m.senderId);
    });
    partnerIds.delete(req.user.id);

    partners = await prisma.user.findMany({
      where: { id: { in: [...partnerIds] } },
      select: { id: true, name: true, title: true },
    });
  }

  const results = await Promise.all(
    partners.map(async (partner) => {
      const [lastMessage, unreadCount] = await Promise.all([
        prisma.message.findFirst({
          where: {
            OR: [
              { senderId: req.user.id, receiverId: partner.id },
              { senderId: partner.id, receiverId: req.user.id },
            ],
          },
          orderBy: { createdAt: "desc" },
        }),
        prisma.message.count({ where: { senderId: partner.id, receiverId: req.user.id, read: false } }),
      ]);

      return {
        id: partner.id,
        name: partner.name,
        title: partner.title,
        lastMessage: lastMessage?.content ?? null,
        lastMessageAt: lastMessage?.createdAt ?? null,
        unread: unreadCount,
        online: isUserOnline(partner.id),
      };
    })
  );

  results.sort((a, b) => new Date(b.lastMessageAt || 0) - new Date(a.lastMessageAt || 0));

  return res.json({ conversations: results });
}

async function thread(req, res) {
  const partnerId = req.query.with;
  if (!partnerId) return res.status(400).json({ error: "Missing 'with' query param" });

  const messages = await prisma.message.findMany({
    where: {
      OR: [
        { senderId: req.user.id, receiverId: partnerId },
        { senderId: partnerId, receiverId: req.user.id },
      ],
    },
    orderBy: { createdAt: "asc" },
  });

  await prisma.message.updateMany({
    where: { senderId: partnerId, receiverId: req.user.id, read: false },
    data: { read: true },
  });

  return res.json({ messages });
}

async function send(req, res) {
  const { receiverId, content } = req.body;
  if (!receiverId || typeof content !== "string" || content.trim().length === 0) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const receiver = await prisma.user.findUnique({ where: { id: receiverId } });
  if (!receiver) return res.status(404).json({ error: "Recipient not found" });

  const validPair =
    (req.user.role === "STUDENT" && receiver.role === "THERAPIST") ||
    (req.user.role === "THERAPIST" && receiver.role === "STUDENT");
  if (!validPair) {
    return res.status(403).json({ error: "Students and therapists can only message each other" });
  }

  const message = await prisma.message.create({
    data: { senderId: req.user.id, receiverId, content: content.trim() },
  });

  const io = req.app.get("io");
  if (io) {
    io.to(`user:${receiverId}`).emit("message:new", message);
    io.to(`user:${req.user.id}`).emit("message:new", message);
  }

  const sender = await prisma.user.findUnique({ where: { id: req.user.id }, select: { name: true } });
  await createNotification(
    io,
    receiverId,
    "message_received",
    "New message",
    `${sender.name} sent you a message`,
    { conversationWith: req.user.id }
  );

  return res.json({ message });
}

async function unreadCount(req, res) {
  const count = await prisma.message.count({ where: { receiverId: req.user.id, read: false } });
  return res.json({ count });
}

module.exports = { conversations, thread, send, unreadCount };
