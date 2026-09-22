const prisma = require("../prisma/client");

function atMinute(day, minute) {
  const d = new Date(day);
  d.setHours(0, minute, 0, 0);
  return d;
}

/**
 * Materializes concrete AvailabilitySlot rows for a therapist across
 * [from, to] from their weekly AvailabilityRule template, splitting each
 * enabled day's window into sessionDurationMinutes-sized chunks separated
 * by bufferMinutes. Idempotent — re-running for an already-generated range
 * just upserts the same rows (unique on therapistId+startTime).
 */
async function generateSlotsForTherapist(therapistId, from, to) {
  const therapist = await prisma.user.findUnique({
    where: { id: therapistId },
    select: { sessionDurationMinutes: true, bufferMinutes: true },
  });
  if (!therapist) return;

  const rules = await prisma.availabilityRule.findMany({
    where: { therapistId, enabled: true },
  });
  if (rules.length === 0) return;

  const rulesByDay = new Map(rules.map((r) => [r.dayOfWeek, r]));
  const step = therapist.sessionDurationMinutes + therapist.bufferMinutes;

  const cursor = new Date(from);
  cursor.setHours(0, 0, 0, 0);
  const end = new Date(to);
  end.setHours(0, 0, 0, 0);

  const slotsToCreate = [];
  while (cursor <= end) {
    const rule = rulesByDay.get(cursor.getDay());
    if (rule) {
      for (let minute = rule.startMinute; minute + therapist.sessionDurationMinutes <= rule.endMinute; minute += step) {
        const startTime = atMinute(cursor, minute);
        if (startTime > new Date()) {
          slotsToCreate.push({
            therapistId,
            startTime,
            endTime: atMinute(cursor, minute + therapist.sessionDurationMinutes),
          });
        }
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  if (slotsToCreate.length === 0) return;

  await prisma.$transaction(
    slotsToCreate.map((slot) =>
      prisma.availabilitySlot.upsert({
        where: { therapistId_startTime: { therapistId: slot.therapistId, startTime: slot.startTime } },
        update: {},
        create: slot,
      })
    )
  );
}

module.exports = { generateSlotsForTherapist };
