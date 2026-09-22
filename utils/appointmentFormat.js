// Shared formatting for the backend's Appointment shape ({startTime, status,
// sessionType, student:{name}, therapist:{name}, ...}) into the display
// strings the counsellor/student screens were originally hardcoded with
// ("Today" / "10:00 AM" / "Confirmed").
export function formatDateLabel(startTime) {
  const date = new Date(startTime);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  if (target.getTime() === today.getTime()) return "Today";
  if (target.getTime() === tomorrow.getTime()) return "Tomorrow";
  return date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

export function formatTimeLabel(startTime) {
  return new Date(startTime).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

const STATUS_LABELS = {
  pending: "Pending",
  confirmed: "Confirmed",
  rejected: "Declined",
  cancelled: "Cancelled",
  completed: "Completed",
  expired: "Expired",
};

export function statusLabel(status) {
  return STATUS_LABELS[status] || status;
}

// Adapts a backend appointment (as seen by the THERAPIST) into the shape
// CounsellorAppointments.js / CounsellorAppointmentDetails.js / CounsellorDashboard.js render.
export function toCounsellorView(appointment) {
  return {
    id: appointment.id,
    student: appointment.student?.name || "Unknown student",
    studentId: appointment.student?.id,
    date: formatDateLabel(appointment.startTime),
    time: formatTimeLabel(appointment.startTime),
    type: appointment.sessionType,
    mode: appointment.sessionType,
    reason: appointment.reason,
    status: statusLabel(appointment.status),
    rawStatus: appointment.status,
    startTime: appointment.startTime,
    review: appointment.review || null,
  };
}

// Adapts a backend appointment (as seen by the STUDENT) into the shape
// Appointments.js / AppointmentConfirmation.js render.
export function toStudentView(appointment) {
  return {
    id: appointment.id,
    therapist: {
      id: appointment.therapist?.id,
      name: appointment.therapist?.name || "Unknown counsellor",
      title: appointment.therapist?.title || "",
      specialty: appointment.therapist?.specializations || [],
    },
    date: formatDateLabel(appointment.startTime),
    time: formatTimeLabel(appointment.startTime),
    sessionType: appointment.sessionType,
    reason: appointment.reason,
    status: statusLabel(appointment.status),
    rawStatus: appointment.status,
    startTime: appointment.startTime,
    review: appointment.review || null,
  };
}
