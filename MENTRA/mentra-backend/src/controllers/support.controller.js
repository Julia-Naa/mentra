const prisma = require("../prisma/client");

async function create(req, res) {
  const { name, email, message } = req.body;

  if (typeof name !== "string" || !name.trim()) return res.status(400).json({ error: "Name is required" });
  if (typeof email !== "string" || !email.trim()) return res.status(400).json({ error: "Email is required" });
  if (typeof message !== "string" || !message.trim()) return res.status(400).json({ error: "Message is required" });

  const ticket = await prisma.supportTicket.create({
    data: { name: name.trim(), email: email.trim().toLowerCase(), message: message.trim() },
  });

  return res.json({ success: true, ticket: { id: ticket.id, createdAt: ticket.createdAt } });
}

module.exports = { create };
