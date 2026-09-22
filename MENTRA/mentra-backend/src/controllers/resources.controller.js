const prisma = require("../prisma/client");

async function list(req, res) {
  const { category, type, search, bookmarked } = req.query;
  const where = {};
  if (category) where.category = category;
  if (type) where.type = type;
  // SQLite's connector doesn't support Prisma's `mode: "insensitive"` filter
  // (Postgres-only) — SQLite's own LIKE is already case-insensitive for
  // standard Latin text, so a plain `contains` does the job here.
  if (search) {
    where.OR = [{ title: { contains: search } }, { body: { contains: search } }];
  }
  if (bookmarked === "true") {
    where.bookmarks = { some: { userId: req.user.id } };
  }

  const resources = await prisma.resource.findMany({
    where,
    include: {
      author: { select: { id: true, name: true, role: true } },
      bookmarks: { where: { userId: req.user.id }, select: { id: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return res.json({
    resources: resources.map(({ bookmarks, ...r }) => ({ ...r, isBookmarked: bookmarks.length > 0 })),
  });
}

async function bookmark(req, res) {
  const { id } = req.params;
  const resource = await prisma.resource.findUnique({ where: { id } });
  if (!resource) return res.status(404).json({ error: "Resource not found" });

  await prisma.resourceBookmark.upsert({
    where: { userId_resourceId: { userId: req.user.id, resourceId: id } },
    update: {},
    create: { userId: req.user.id, resourceId: id },
  });
  return res.json({ success: true, isBookmarked: true });
}

async function unbookmark(req, res) {
  const { id } = req.params;
  await prisma.resourceBookmark.deleteMany({ where: { userId: req.user.id, resourceId: id } });
  return res.json({ success: true, isBookmarked: false });
}

async function create(req, res) {
  if (req.user.role !== "THERAPIST" && req.user.role !== "ADMIN") {
    return res.status(403).json({ error: "Only therapists and admins can add resources" });
  }

  const { title, body, url, type, category, duration } = req.body;

  if (typeof title !== "string" || !title.trim()) return res.status(400).json({ error: "Title is required" });
  if (typeof body !== "string" || !body.trim()) return res.status(400).json({ error: "Description is required" });

  const trimmedUrl = typeof url === "string" ? url.trim() : "";
  if (trimmedUrl) {
    let parsed;
    try {
      parsed = new URL(trimmedUrl);
    } catch {
      return res.status(400).json({ error: "Link must be a valid URL" });
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return res.status(400).json({ error: "Link must start with http:// or https://" });
    }
  }

  const resource = await prisma.resource.create({
    data: {
      title: title.trim(),
      body: body.trim(),
      url: trimmedUrl || null,
      type: type || "Article",
      category: category || null,
      duration: duration || null,
      authorId: req.user.id,
    },
  });

  return res.json({ resource });
}

async function remove(req, res) {
  const { id } = req.params;
  const resource = await prisma.resource.findUnique({ where: { id } });
  if (!resource) return res.status(404).json({ error: "Resource not found" });
  if (resource.authorId !== req.user.id && req.user.role !== "ADMIN") {
    return res.status(403).json({ error: "Not allowed" });
  }

  await prisma.resource.delete({ where: { id } });
  return res.json({ success: true });
}

module.exports = { list, create, remove, bookmark, unbookmark };
