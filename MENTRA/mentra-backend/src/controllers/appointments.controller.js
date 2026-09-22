const prisma = require("../prisma/client");
const { withEffectiveStatus } = require("../lib/appointments");
const { createNotification } = require("../lib/notifications");
const { startOfToday, startOfTomorrow } = require("../lib/moods"); // day-boundary helpers, role-agnostic
const { parseArrayField } = require("../lib/serialize");

function counterpartSelect() {
  return { select: { id: true, name: true, title: true, specializations: true } };
}

function formatAppointment(appointment) {
  return withEffectiveStatus({
    ...appointment,
    student: appointment.student && { ...appointment.student, specializations: parseArrayField(appointment.student.specializations) },
    therapist: appointment.therapist && { ...appointment.therapist, specializations: parseArrayField(appointment.therapist.specializations) },
  });
}

async function list(req, res) {
  const { when } = req.query;
  const roleFilter =
    req.user.role === "STUDENT" ? { studentId: req.user.id } : { therapistId: req.user.id };

  const where = { ...roleFilter };
  if (when === "today") {
    where.startTime = { gte: startOfToday(), lt: startOfTomorrow() };
  } else if (when === "upcoming") {
    where.startTime = { gte: new Date() };
  } else if (when === "pending") {
    where.status = "pending";
  }

  const appointments = await prisma.appointment.findMany({
    where,
    include: { student: counterpartSelect(), therapist: counterpartSelect(), review: true },
    orderBy: { startTime: "asc" },
  });

  return res.json({ appointments: appointments.map(formatAppointment) });
}

async function create(req, res) {
  if (req.user.role !== "STUDENT") {
    return res.status(403).json({ error: "Only students can book appointments" });
  }

  const { slotId, sessionType, reason } = req.body;
  if (!slotId) return res.status(400).json({ error: "Missing slotId" });

  try {
    const appointment = await prisma.$transaction(async (tx) => {
      const claim = await tx.availabilitySlot.updateMany({
        where: { id: slotId, isBooked: false, startTime: { gt: new Date() } },
        data: { isBooked: true },
      });

      if (claim.count === 0) throw new Error("SLOT_UNAVAILABLE");

      const slot = await tx.availabilitySlot.findUniqueOrThrow({ where: { id: slotId } });

      return tx.appointment.create({
        data: {
          studentId: req.user.id,
          therapistId: slot.therapistId,
          slotId: slot.id,
          startTime: slot.startTime,
          sessionType: sessionType || "Video Session",
          reason: reason || null,
          status: "pending",
        },
        include: { student: counterpartSelect(), therapist: counterpartSelect() },
      });
    });

    await createNotification(
      req.app.get("io"),
      appointment.therapistId,
      "appointment_requested",
      "New appointment request",
      `${appointment.student.name} requested a session on ${new Date(appointment.startTime).toLocaleString()}`,
      { appointmentId: appointment.id }
    );

    return res.json({ appointment: formatAppointment(appointment) });
  } catch {
    return res.status(409).json({ error: "That time is no longer available — please pick another." });
  }
}

async function respond(req, res) {
  if (req.user.role !== "THERAPIST") {
    return res.status(403).json({ error: "Only therapists can respond to booking requests" });
  }

  const { action } = req.body;
  if (action !== "accept" && action !== "reject") {
    return res.status(400).json({ error: "Invalid action" });
  }

  const { id } = req.params;
  const appointment = await prisma.appointment.findUnique({ where: { id } });

  if (!appointment || appointment.therapistId !== req.user.id) {
    return res.status(404).json({ error: "Appointment not found" });
  }

  if (appointment.status !== "pending") {
    return res.status(409).json({ error: "This request has already been responded to" });
  }

  if (action === "accept") {
    const updated = await prisma.appointment.update({ where: { id }, data: { status: "confirmed" } });
    await createNotification(
      req.app.get("io"),
      appointment.studentId,
      "appointment_confirmed",
      "Appointment confirmed",
      `Your session on ${new Date(appointment.startTime).toLocaleString()} was confirmed`,
      { appointmentId: appointment.id }
    );
    return res.json({ appointment: formatAppointment(updated) });
  }

  await prisma.$transaction([
    prisma.appointment.update({ where: { id }, data: { status: "rejected" } }),
    ...(appointment.slotId
      ? [prisma.availabilitySlot.update({ where: { id: appointment.slotId }, data: { isBooked: false } })]
      : []),
  ]);

  await createNotification(
    req.app.get("io"),
    appointment.studentId,
    "appointment_rejected",
    "Appointment declined",
    `Your session request for ${new Date(appointment.startTime).toLocaleString()} was declined`,
    { appointmentId: appointment.id }
  );

  return res.json({ success: true });
}

async function cancel(req, res) {
  const { id } = req.params;
  const appointment = await prisma.appointment.findUnique({ where: { id } });

  if (!appointment) return res.status(404).json({ error: "Appointment not found" });

  const isOwner = appointment.studentId === req.user.id || appointment.therapistId === req.user.id;
  if (!isOwner) return res.status(403).json({ error: "Not allowed" });

  await prisma.$transaction([
    prisma.appointment.update({ where: { id }, data: { status: "cancelled" } }),
    ...(appointment.slotId
      ? [prisma.availabilitySlot.update({ where: { id: appointment.slotId }, data: { isBooked: false } })]
      : []),
  ]);

  const otherPartyId = req.user.id === appointment.studentId ? appointment.therapistId : appointment.studentId;
  await createNotification(
    req.app.get("io"),
    otherPartyId,
    "appointment_cancelled",
    "Appointment cancelled",
    `The session on ${new Date(appointment.startTime).toLocaleString()} was cancelled`,
    { appointmentId: appointment.id }
  );

  return res.json({ success: true });
}

async function setNotes(req, res) {
  if (req.user.role !== "THERAPIST") {
    return res.status(403).json({ error: "Only therapists can add session notes" });
  }

  const { id } = req.params;
  const { notes } = req.body;
  if (typeof notes !== "string") return res.status(400).json({ error: "Notes must be text" });

  const appointment = await prisma.appointment.findUnique({ where: { id } });
  if (!appointment || appointment.therapistId !== req.user.id) {
    return res.status(404).json({ error: "Appointment not found" });
  }

  const updated = await prisma.appointment.update({ where: { id }, data: { notes: notes.trim() || null } });
  return res.json({ notes: updated.notes });
}

module.exports = { list, create, respond, cancel, setNotes };
