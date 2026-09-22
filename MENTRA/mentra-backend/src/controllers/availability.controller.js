const prisma = require("../prisma/client");
const { generateSlotsForTherapist } = require("../lib/availability");
const { indexToDayName, dayNameToIndex, parseTimeLabel, formatTimeLabel } = require("../lib/scheduleFormat");

const DEFAULT_START = parseTimeLabel("08:00 AM");
const DEFAULT_END = parseTimeLabel("04:00 PM");

async function getRules(req, res) {
  if (req.user.role !== "THERAPIST") return res.status(403).json({ error: "Not allowed" });

  let rules = await prisma.availabilityRule.findMany({ where: { therapistId: req.user.id } });

  if (rules.length === 0) {
    await prisma.$transaction(
      [0, 1, 2, 3, 4, 5, 6].map((dayOfWeek) =>
        prisma.availabilityRule.create({
          data: {
            therapistId: req.user.id,
            dayOfWeek,
            enabled: dayOfWeek >= 1 && dayOfWeek <= 5,
            startMinute: DEFAULT_START,
            endMinute: DEFAULT_END,
          },
        })
      )
    );
    rules = await prisma.availabilityRule.findMany({ where: { therapistId: req.user.id } });
  }

  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: { sessionDurationMinutes: true, bufferMinutes: true, acceptingAppointments: true },
  });

  const schedule = rules
    .sort((a, b) => a.dayOfWeek - b.dayOfWeek)
    .map((r) => ({
      dayOfWeek: r.dayOfWeek,
      day: indexToDayName(r.dayOfWeek),
      enabled: r.enabled,
      start: formatTimeLabel(r.startMinute),
      end: formatTimeLabel(r.endMinute),
    }));

  return res.json({
    schedule,
    sessionDurationMinutes: user.sessionDurationMinutes,
    bufferMinutes: user.bufferMinutes,
    acceptingAppointments: user.acceptingAppointments,
  });
}

async function putRules(req, res) {
  if (req.user.role !== "THERAPIST") return res.status(403).json({ error: "Not allowed" });

  const { schedule, sessionDurationMinutes, bufferMinutes } = req.body;
  if (!Array.isArray(schedule)) return res.status(400).json({ error: "schedule must be an array" });

  const duration = Number(sessionDurationMinutes) || 50;
  const buffer = Number(bufferMinutes) || 0;

  await prisma.$transaction([
    prisma.user.update({
      where: { id: req.user.id },
      data: { sessionDurationMinutes: duration, bufferMinutes: buffer },
    }),
    ...schedule.map((row) => {
      const dayOfWeek = typeof row.dayOfWeek === "number" ? row.dayOfWeek : dayNameToIndex(row.day);
      const startMinute = parseTimeLabel(row.start) ?? DEFAULT_START;
      const endMinute = parseTimeLabel(row.end) ?? DEFAULT_END;
      return prisma.availabilityRule.upsert({
        where: { therapistId_dayOfWeek: { therapistId: req.user.id, dayOfWeek } },
        update: { enabled: !!row.enabled, startMinute, endMinute },
        create: { therapistId: req.user.id, dayOfWeek, enabled: !!row.enabled, startMinute, endMinute },
      });
    }),
  ]);

  return res.json({ success: true });
}

async function setAccepting(req, res) {
  if (req.user.role !== "THERAPIST") return res.status(403).json({ error: "Not allowed" });

  const { acceptingAppointments } = req.body;
  const updated = await prisma.user.update({
    where: { id: req.user.id },
    data: { acceptingAppointments: !!acceptingAppointments },
  });

  return res.json({ acceptingAppointments: updated.acceptingAppointments });
}

async function getSlots(req, res) {
  const { therapistId, from, to } = req.query;
  if (!therapistId) return res.status(400).json({ error: "Missing therapistId" });

  const fromDate = from ? new Date(from) : new Date();
  const toDate = to ? new Date(to) : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

  await generateSlotsForTherapist(therapistId, fromDate, toDate);

  const slots = await prisma.availabilitySlot.findMany({
    where: { therapistId, isBooked: false, startTime: { gte: new Date(), lte: toDate } },
    orderBy: { startTime: "asc" },
  });

  return res.json({ slots });
}

module.exports = { getRules, putRules, setAccepting, getSlots };
