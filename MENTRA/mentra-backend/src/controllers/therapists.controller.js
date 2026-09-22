const prisma = require("../prisma/client");
const { parseArrayField } = require("../lib/serialize");

function withParsedArrays(therapist) {
  return {
    ...therapist,
    specializations: parseArrayField(therapist.specializations),
    qualifications: parseArrayField(therapist.qualifications),
  };
}

async function withRatings(therapists) {
  const ids = therapists.map((t) => t.id);
  const grouped = await prisma.review.groupBy({
    by: ["therapistId"],
    where: { therapistId: { in: ids } },
    _avg: { rating: true },
    _count: { rating: true },
  });
  const byId = new Map(grouped.map((g) => [g.therapistId, g]));

  return therapists.map((t) => {
    const stats = byId.get(t.id);
    return {
      ...withParsedArrays(t),
      rating: stats ? Math.round(stats._avg.rating * 10) / 10 : null,
      reviewCount: stats ? stats._count.rating : 0,
    };
  });
}

const SELECT_FIELDS = {
  id: true,
  name: true,
  title: true,
  bio: true,
  specializations: true,
  qualifications: true,
  experienceYears: true,
  acceptingAppointments: true,
  verified: true,
};

async function list(req, res) {
  const { specialization, sortBy } = req.query;

  // Only verified therapists are visible to students — verification is a
  // precondition of listing, set only by an admin, never client-assertable.
  const where = { role: "THERAPIST", verified: true };
  // specializations is stored as a JSON-encoded string (SQLite has no native
  // scalar-list type — see lib/serialize.js), so filtering it is a substring
  // match on that raw string rather than a real array `has` query.
  if (specialization) where.specializations = { contains: specialization };

  const therapists = await prisma.user.findMany({
    where,
    select: SELECT_FIELDS,
    orderBy: { name: "asc" },
  });

  let withStats = await withRatings(therapists);

  if (sortBy === "rating") {
    withStats = withStats.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  } else if (sortBy === "experience") {
    withStats = withStats.sort((a, b) => (b.experienceYears ?? 0) - (a.experienceYears ?? 0));
  } else if (sortBy === "reviews") {
    withStats = withStats.sort((a, b) => b.reviewCount - a.reviewCount);
  }
  // sortBy === "recommended" (default): keep the name-asc DB order — with no
  // real recommendation signal (e.g. past sessions, specialization match) to
  // rank on yet, alphabetical is an honest default rather than a fake score.

  return res.json({ therapists: withStats });
}

async function getOne(req, res) {
  const therapist = await prisma.user.findFirst({
    where: { id: req.params.id, role: "THERAPIST", verified: true },
    select: SELECT_FIELDS,
  });
  if (!therapist) return res.status(404).json({ error: "Therapist not found" });
  const [withRating] = await withRatings([therapist]);
  return res.json({ therapist: withRating });
}

module.exports = { list, getOne };
