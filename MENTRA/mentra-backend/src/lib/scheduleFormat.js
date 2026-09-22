const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function dayNameToIndex(name) {
  const idx = DAY_NAMES.indexOf(name);
  return idx === -1 ? null : idx;
}

function indexToDayName(idx) {
  return DAY_NAMES[idx];
}

// "08:00 AM" -> 480 (minutes since midnight)
function parseTimeLabel(label) {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(label).trim());
  if (!match) return null;
  let [, hours, minutes, meridiem] = match;
  hours = parseInt(hours, 10) % 12;
  if (meridiem.toUpperCase() === "PM") hours += 12;
  return hours * 60 + parseInt(minutes, 10);
}

// 480 -> "08:00 AM"
function formatTimeLabel(totalMinutes) {
  const hours24 = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const meridiem = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${String(hours12).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${meridiem}`;
}

module.exports = { DAY_NAMES, dayNameToIndex, indexToDayName, parseTimeLabel, formatTimeLabel };
