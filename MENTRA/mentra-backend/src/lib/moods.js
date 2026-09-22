// Ported from the reference Next.js app's src/lib/moods.ts.
const VALID_MOODS = ["great", "good", "okay", "low", "bad"];

// Order matches worst-to-best; index + 1 gives a 1-5 scale for charting.
const MOOD_VALUES = { bad: 1, low: 2, okay: 3, good: 4, great: 5 };

function moodValue(mood) {
  return MOOD_VALUES[mood] ?? 3;
}

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function startOfTomorrow() {
  const start = startOfToday();
  return new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1);
}

function calculateStreak(entryDates) {
  if (entryDates.length === 0) return 0;

  const days = new Set(entryDates.map((date) => new Date(date).toDateString()));
  const cursor = new Date();

  if (!days.has(cursor.toDateString())) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (days.has(cursor.toDateString())) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

module.exports = { VALID_MOODS, moodValue, startOfToday, startOfTomorrow, calculateStreak };
