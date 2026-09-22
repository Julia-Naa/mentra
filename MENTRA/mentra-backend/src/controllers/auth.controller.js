const prisma = require("../prisma/client");
const { hashPassword, comparePassword } = require("../lib/password");
const { signAccessToken } = require("../lib/jwt");
const { SECURITY_QUESTIONS } = require("../lib/securityQuestions");
const { getClientIp, isRateLimited, recordFailedAttempt } = require("../lib/rateLimit");
const { sanitizeUser } = require("../lib/serialize");

async function signup(req, res) {
  const { name, email, password, role, securityQuestion, securityAnswer } = req.body;

  if (!name || !email || !password || !role || !securityQuestion || !securityAnswer) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  if (role !== "STUDENT" && role !== "THERAPIST" && role !== "ADMIN") {
    return res.status(400).json({ error: "Invalid role" });
  }

  if (typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ error: "Password must be at least 8 characters" });
  }

  if (!SECURITY_QUESTIONS.includes(securityQuestion)) {
    return res.status(400).json({ error: "Invalid security question" });
  }

  if (typeof securityAnswer !== "string" || !securityAnswer.trim()) {
    return res.status(400).json({ error: "Security answer is required" });
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existingUser) {
    return res.status(409).json({ error: "An account with this email already exists" });
  }

  const passwordHash = await hashPassword(password);
  const securityAnswerHash = await hashPassword(securityAnswer.trim().toLowerCase());

  const user = await prisma.user.create({
    data: { name, email: normalizedEmail, passwordHash, role, securityQuestion, securityAnswerHash },
  });

  const token = signAccessToken(user);
  return res.json({ token, user: sanitizeUser(user) });
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const ip = getClientIp(req);
  if (await isRateLimited(ip, "login")) {
    return res.status(429).json({ error: "Too many attempts. Please try again later." });
  }

  const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
  if (!user) {
    await recordFailedAttempt(ip, "login");
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const passwordMatches = await comparePassword(password, user.passwordHash);
  if (!passwordMatches) {
    await recordFailedAttempt(ip, "login");
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = signAccessToken(user);
  return res.json({ token, user: sanitizeUser(user) });
}

async function forgotPasswordLookup(req, res) {
  const { email } = req.body;
  if (!email || typeof email !== "string") {
    return res.status(400).json({ error: "Email is required" });
  }

  const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });

  // Decoy question when there's no real account, so this endpoint can't be
  // used to enumerate which emails have accounts.
  const question =
    user?.securityQuestion && user?.securityAnswerHash ? user.securityQuestion : SECURITY_QUESTIONS[0];

  return res.json({ question });
}

async function forgotPasswordReset(req, res) {
  const { email, answer, newPassword } = req.body;
  if (!email || !answer || !newPassword) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  if (typeof newPassword !== "string" || newPassword.length < 8) {
    return res.status(400).json({ error: "New password must be at least 8 characters" });
  }

  const ip = getClientIp(req);
  if (await isRateLimited(ip, "password-reset")) {
    return res.status(403).json({ error: "Incorrect answer" });
  }

  const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
  if (!user || !user.securityAnswerHash) {
    await recordFailedAttempt(ip, "password-reset");
    return res.status(403).json({ error: "Incorrect answer" });
  }

  const answerMatches = await comparePassword(String(answer).trim().toLowerCase(), user.securityAnswerHash);
  if (!answerMatches) {
    await recordFailedAttempt(ip, "password-reset");
    return res.status(403).json({ error: "Incorrect answer" });
  }

  const passwordHash = await hashPassword(newPassword);
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash } });

  return res.json({ success: true });
}

async function me(req, res) {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json({ user: sanitizeUser(user) });
}

module.exports = { signup, login, forgotPasswordLookup, forgotPasswordReset, me };
