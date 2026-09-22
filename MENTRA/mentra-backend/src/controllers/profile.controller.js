const prisma = require("../prisma/client");
const { hashPassword, comparePassword } = require("../lib/password");
const { sanitizeUser, serializeArrayField } = require("../lib/serialize");

async function getProfile(req, res) {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json({ user: sanitizeUser(user) });
}

async function updateProfile(req, res) {
  const { name, email } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "Name is required" });
  }
  if (!email || typeof email !== "string" || !email.trim()) {
    return res.status(400).json({ error: "Email is required" });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existing && existing.id !== req.user.id) {
    return res.status(409).json({ error: "That email is already in use" });
  }

  const data = { name: name.trim(), email: normalizedEmail };

  if (req.user.role === "STUDENT") {
    const { phone, university, programme } = req.body;
    if (phone !== undefined) data.phone = phone || null;
    if (university !== undefined) data.university = university || null;
    if (programme !== undefined) data.programme = programme || null;
  }

  if (req.user.role === "THERAPIST") {
    const { title, bio, experienceYears, specializations, qualifications } = req.body;
    if (title !== undefined) data.title = title || null;
    if (bio !== undefined) data.bio = bio || null;
    if (experienceYears !== undefined) data.experienceYears = experienceYears === null ? null : Number(experienceYears);
    if (specializations !== undefined) data.specializations = serializeArrayField(specializations);
    if (qualifications !== undefined) data.qualifications = serializeArrayField(qualifications);
  }

  const updated = await prisma.user.update({ where: { id: req.user.id }, data });
  return res.json({ user: sanitizeUser(updated) });
}

async function updatePassword(req, res) {
  const { currentPassword, newPassword } = req.body;
  if (typeof newPassword !== "string" || newPassword.length < 8) {
    return res.status(400).json({ error: "New password must be at least 8 characters" });
  }

  const user = await prisma.user.findUniqueOrThrow({ where: { id: req.user.id } });
  const currentMatches = typeof currentPassword === "string" && (await comparePassword(currentPassword, user.passwordHash));
  if (!currentMatches) return res.status(403).json({ error: "Current password is incorrect" });

  const passwordHash = await hashPassword(newPassword);
  await prisma.user.update({ where: { id: req.user.id }, data: { passwordHash } });
  return res.json({ success: true });
}

async function updateNotificationSettings(req, res) {
  const { notifyAppointments, notifyMessages, notifyEmail, darkMode } = req.body;
  const data = {};
  if (notifyAppointments !== undefined) data.notifyAppointments = !!notifyAppointments;
  if (notifyMessages !== undefined) data.notifyMessages = !!notifyMessages;
  if (notifyEmail !== undefined) data.notifyEmail = !!notifyEmail;
  if (darkMode !== undefined) data.darkMode = !!darkMode;

  const updated = await prisma.user.update({ where: { id: req.user.id }, data });
  return res.json({ user: sanitizeUser(updated) });
}

async function uploadAvatar(req, res) {
  if (!req.file) return res.status(400).json({ error: "No image file was provided" });

  const avatarUrl = `/uploads/avatars/${req.file.filename}`;
  const updated = await prisma.user.update({ where: { id: req.user.id }, data: { avatarUrl } });
  return res.json({ user: sanitizeUser(updated) });
}

module.exports = { getProfile, updateProfile, updatePassword, updateNotificationSettings, uploadAvatar };
