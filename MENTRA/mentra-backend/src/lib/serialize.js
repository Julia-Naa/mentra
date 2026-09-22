// specializations/qualifications are stored as JSON-encoded strings (SQLite
// has no native scalar-list type) but every API response should still hand
// back real arrays, so every user object crossing the API boundary goes
// through here first.
function parseArrayField(value) {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function serializeArrayField(value) {
  return JSON.stringify(Array.isArray(value) ? value : []);
}

function sanitizeUser(user) {
  if (!user) return user;
  const { passwordHash, securityAnswerHash, ...safe } = user;
  return {
    ...safe,
    specializations: parseArrayField(safe.specializations),
    qualifications: parseArrayField(safe.qualifications),
  };
}

module.exports = { sanitizeUser, parseArrayField, serializeArrayField };
