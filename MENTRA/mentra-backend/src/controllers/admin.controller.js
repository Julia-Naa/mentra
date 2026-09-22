const prisma = require("../prisma/client");
const { sanitizeUser } = require("../lib/serialize");

async function listPractitioners(req, res) {
  const practitioners = await prisma.user.findMany({
    where: { role: "THERAPIST" },
    orderBy: [{ verified: "asc" }, { createdAt: "desc" }],
  });
  return res.json({ practitioners: practitioners.map(sanitizeUser) });
}

async function setVerified(req, res) {
  const { id } = req.params;
  const { verified } = req.body;
  if (typeof verified !== "boolean") {
    return res.status(400).json({ error: "verified must be true or false" });
  }

  const practitioner = await prisma.user.findFirst({ where: { id, role: "THERAPIST" } });
  if (!practitioner) return res.status(404).json({ error: "Practitioner not found" });

  const updated = await prisma.user.update({ where: { id }, data: { verified } });
  return res.json({ practitioner: sanitizeUser(updated) });
}

async function metrics(req, res) {
  const [totalStudents, totalTherapists, verifiedTherapists, totalAppointments, totalResources, totalSupportTickets] =
    await Promise.all([
      prisma.user.count({ where: { role: "STUDENT" } }),
      prisma.user.count({ where: { role: "THERAPIST" } }),
      prisma.user.count({ where: { role: "THERAPIST", verified: true } }),
      prisma.appointment.count(),
      prisma.resource.count(),
      prisma.supportTicket.count(),
    ]);

  return res.json({
    metrics: {
      totalStudents,
      totalTherapists,
      verifiedTherapists,
      pendingTherapists: totalTherapists - verifiedTherapists,
      totalAppointments,
      totalResources,
      totalSupportTickets,
    },
  });
}

module.exports = { listPractitioners, setVerified, metrics };
