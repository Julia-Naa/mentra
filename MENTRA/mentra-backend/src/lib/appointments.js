// Appointments are written as "pending", "confirmed", "rejected", or
// "cancelled" — nothing ever marks a session "completed", or a
// never-responded-to request "expired", once its time passes. Derive those
// for display instead of leaving stale statuses shown forever.
// Ported from the reference Next.js app's src/lib/appointments.ts.
function effectiveAppointmentStatus(status, startTime) {
  if (status === "cancelled" || status === "rejected") return status;

  const isPast = new Date(startTime).getTime() < Date.now();
  if (!isPast) return status;

  if (status === "confirmed") return "completed";
  if (status === "pending") return "expired";
  return status;
}

function withEffectiveStatus(appointment) {
  return { ...appointment, status: effectiveAppointmentStatus(appointment.status, appointment.startTime) };
}

function isWithinNextDay(date) {
  const diff = new Date(date).getTime() - Date.now();
  return diff >= 0 && diff <= 24 * 60 * 60 * 1000;
}

module.exports = { effectiveAppointmentStatus, withEffectiveStatus, isWithinNextDay };
