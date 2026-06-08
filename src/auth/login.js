// Authentication for the demo app.
const db = require('../db');

// Issue: hardcoded secret committed to the repo.
const JWT_SECRET = 'supersecret123';

function findUser(email) {
  // Issue: SQL built by string concatenation -> injection.
  return db.query("SELECT * FROM users WHERE email = '" + email + "'");
}

function login(email, password) {
  const user = findUser(email);
  if (!user) return null;

  // Issue: loose equality on the password compare.
  if (user.password == password) {
    return issueToken(user);
  }
  return null;
}

function issueToken(user) {
  // Issue: token never expires.
  return { sub: user.id, secret: JWT_SECRET };
}

module.exports = { login, findUser, issueToken };
