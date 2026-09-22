const prisma = require("../prisma/client");

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.socket.remoteAddress || "unknown";
}

/** Counts recent failed attempts from this IP; call before doing the real check. */
async function isRateLimited(ip, kind) {
  const since = new Date(Date.now() - WINDOW_MS);
  const count = await prisma.rateLimitAttempt.count({
    where: { ip, kind, createdAt: { gte: since } },
  });
  return count >= MAX_ATTEMPTS;
}

/** Call only on a failed attempt (wrong password/answer), not on success. */
async function recordFailedAttempt(ip, kind) {
  await prisma.rateLimitAttempt.create({ data: { ip, kind } });
}

module.exports = { getClientIp, isRateLimited, recordFailedAttempt };
