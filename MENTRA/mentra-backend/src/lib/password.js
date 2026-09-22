const bcrypt = require("bcryptjs");

const COST = 10;

function hashPassword(plain) {
  return bcrypt.hash(plain, COST);
}

function comparePassword(plain, hash) {
  return bcrypt.compare(plain, hash);
}

module.exports = { hashPassword, comparePassword };
