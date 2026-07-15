const express = require('express');
const { requireAuth } = require('../middleware/auth');

module.exports = function (db) {
  const router = express.Router();

  router.get('/', requireAuth, (req, res) => {
    const top = db
      .prepare('SELECT username, xp, level, streak FROM users ORDER BY xp DESC LIMIT 20')
      .all();
    res.json(top);
  });

  return router;
};
