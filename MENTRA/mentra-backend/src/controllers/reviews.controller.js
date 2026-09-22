const prisma = require("../prisma/client");
const { effectiveAppointmentStatus } = require("../lib/appointments");

async function create(req, res) {
  if (req.user.role !== "STUDENT") {
    return res.status(403).json({ error: "Only students can leave a review" });
  }

  const { id } = req.params;
  const { rating, comment } = req.body;

  const parsedRating = Number(rating);
  if (!Number.isInteger(parsedRating) || parsedRating < 1 || parsedRating > 5) {
    return res.status(400).json({ error: "Rating must be a whole number from 1 to 5" });
  }

  const appointment = await prisma.appointment.findUnique({ where: { id }, include: { review: true } });
  if (!appointment || appointment.studentId !== req.user.id) {
    return res.status(404).json({ error: "Appointment not found" });
  }

  if (effectiveAppointmentStatus(appointment.status, appointment.startTime) !== "completed") {
    return res.status(409).json({ error: "You can only review a completed session" });
  }

  if (appointment.review) {
    return res.status(409).json({ error: "You've already reviewed this session" });
  }

  const review = await prisma.review.create({
    data: {
      appointmentId: appointment.id,
      studentId: appointment.studentId,
      therapistId: appointment.therapistId,
      rating: parsedRating,
      comment: comment ? String(comment).trim() || null : null,
    },
  });

  return res.json({ review });
}

async function listForTherapist(req, res) {
  const reviews = await prisma.review.findMany({
    where: { therapistId: req.params.id },
    include: { student: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
  return res.json({ reviews });
}

module.exports = { create, listForTherapist };
