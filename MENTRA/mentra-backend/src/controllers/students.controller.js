const prisma = require("../prisma/client");
const { effectiveAppointmentStatus } = require("../lib/appointments");

async function list(req, res) {
  if (req.user.role !== "THERAPIST") return res.status(403).json({ error: "Not allowed" });

  const appointments = await prisma.appointment.findMany({
    where: { therapistId: req.user.id },
    include: { student: { select: { id: true, name: true, university: true, programme: true } } },
    orderBy: { startTime: "asc" },
  });

  const byStudent = new Map();
  for (const appt of appointments) {
    const key = appt.student.id;
    if (!byStudent.has(key)) byStudent.set(key, { student: appt.student, appointments: [] });
    byStudent.get(key).appointments.push(appt);
  }

  const now = Date.now();
  const sixtyDaysAgo = now - 60 * 24 * 60 * 60 * 1000;

  const roster = [...byStudent.values()].map(({ student, appointments: appts }) => {
    const withStatus = appts.map((a) => ({ ...a, effective: effectiveAppointmentStatus(a.status, a.startTime) }));

    const completed = withStatus.filter((a) => a.effective === "completed");
    const lastSession = completed.length
      ? completed.reduce((latest, a) => (a.startTime > latest.startTime ? a : latest))
      : null;

    const upcoming = withStatus
      .filter((a) => ["pending", "confirmed"].includes(a.effective) && a.startTime.getTime() > now)
      .sort((a, b) => a.startTime - b.startTime);
    const nextAppointment = upcoming[0] || null;

    const hasRecentOrUpcoming =
      (lastSession && lastSession.startTime.getTime() > sixtyDaysAgo) || upcoming.length > 0;
    const onlyEverPending = withStatus.every((a) => a.effective === "pending" || a.effective === "expired");

    let status = "Inactive";
    if (hasRecentOrUpcoming) status = "Active";
    else if (onlyEverPending) status = "Pending";

    return {
      id: student.id,
      name: student.name,
      university: student.university,
      programme: student.programme,
      status,
      lastSession: lastSession?.startTime ?? null,
      nextAppointment: nextAppointment?.startTime ?? null,
      sessions: completed.length,
    };
  });

  return res.json({ students: roster });
}

async function getOne(req, res) {
  if (req.user.role !== "THERAPIST") return res.status(403).json({ error: "Not allowed" });

  const { id } = req.params;
  const student = await prisma.user.findFirst({
    where: { id, role: "STUDENT" },
    select: { id: true, name: true, email: true, phone: true, university: true, programme: true },
  });
  if (!student) return res.status(404).json({ error: "Student not found" });

  const appointments = await prisma.appointment.findMany({
    where: { therapistId: req.user.id, studentId: id },
    orderBy: { startTime: "desc" },
  });

  const now = Date.now();
  const withStatus = appointments.map((a) => ({
    id: a.id,
    startTime: a.startTime,
    sessionType: a.sessionType,
    reason: a.reason,
    status: effectiveAppointmentStatus(a.status, a.startTime),
  }));

  const completed = withStatus.filter((a) => a.status === "completed");
  const upcoming = withStatus
    .filter((a) => ["pending", "confirmed"].includes(a.status) && a.startTime.getTime() > now)
    .sort((a, b) => a.startTime - b.startTime);

  return res.json({
    student: {
      ...student,
      sessions: completed.length,
      lastSession: completed[0]?.startTime ?? null,
      nextAppointment: upcoming[0]?.startTime ?? null,
    },
    appointments: withStatus,
  });
}

module.exports = { list, getOne };
