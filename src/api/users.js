// User list endpoint for the demo app.
const db = require('../db');

function listUsers() {
  // Issue: no pagination -> loads the whole table.
  const users = db.query('SELECT * FROM users');

  // Issue: N+1 -> one extra query per user.
  for (const u of users) {
    u.orders = db.query('SELECT * FROM orders WHERE user_id = ' + u.id);
  }
  return users;
}

module.exports = { listUsers };
