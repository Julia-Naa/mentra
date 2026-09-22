const prisma = require("../prisma/client");
const { VALID_MOODS, moodValue, startOfToday, startOfTomorrow, calculateStreak } = require("../lib/moods");

async function create(req, res) {
  if (req.user.role !== "STUDENT") return res.status(403).json({ error: "Only students can log their mood" });

  const { mood, note } = req.body;
  if (!VALID_MOODS.includes(mood)) return res.status(400).json({ error: "Invalid mood value" });

  const existing = await prisma.mood.findFirst({
    where: { userId: req.user.id, createdAt: { gte: startOfToday(), lt: startOfTomorrow() } },
  });

  const saved = existing
    ? await prisma.mood.update({ where: { id: existing.id }, data: { mood, note: note || null } })
    : await prisma.mood.create({ data: { userId: req.user.id, mood, note: note || null } });

  return res.json({ mood: saved });
}

async function today(req, res) {
  const entry = await prisma.mood.findFirst({
    where: { userId: req.user.id, createdAt: { gte: startOfToday(), lt: startOfTomorrow() } },
  });
  return res.json({ mood: entry });
}

async function history(req, res) {
  const days = Number(req.query.days) || 7;
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const [recentEntries, allEntries] = await Promise.all([
    prisma.mood.findMany({
      where: { userId: req.user.id, createdAt: { gte: since } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.mood.findMany({ where: { userId: req.user.id }, select: { createdAt: true } }),
  ]);

  const average = recentEntries.length
    ? recentEntries.reduce((sum, e) => sum + moodValue(e.mood), 0) / recentEntries.length
    : null;

  const streak = calculateStreak(allEntries.map((e) => e.createdAt));

  return res.json({
    entries: recentEntries,
    average,
    streak,
    totalEntries: allEntries.length,
  });
}

module.exports = { create, today, history };
