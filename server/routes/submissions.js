const express = require('express');
const { requireAuth } = require('../middleware/auth');

const XP_PER_CORRECT = { easy: 10, medium: 20, hard: 35 };

module.exports = function (db) {
  const router = express.Router();

  router.post('/', requireAuth, (req, res) => {
    const { problemId, answer } = req.body;
    if (!problemId || answer === undefined) {
      return res.status(400).json({ error: 'problemId and answer are required' });
    }

    const problem = db.prepare('SELECT * FROM problems WHERE id = ?').get(problemId);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });

    const isCorrect = String(answer).trim() === String(problem.correct_answer).trim();

    db.prepare(
      'INSERT INTO submissions (user_id, problem_id, is_correct) VALUES (?, ?, ?)'
    ).run(req.userId, problemId, isCorrect ? 1 : 0);

    let xpGained = 0;
    let streak = db.prepare('SELECT streak, last_active FROM users WHERE id = ?').get(req.userId).streak;

    if (isCorrect) {
      xpGained = XP_PER_CORRECT[problem.difficulty] || 10;

      const user = db.prepare('SELECT last_active, streak FROM users WHERE id = ?').get(req.userId);
      const today = new Date().toISOString().slice(0, 10);
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

      if (user.last_active === today) {
        streak = user.streak; // already active today, streak unchanged
      } else if (user.last_active === yesterday) {
        streak = user.streak + 1; // continued the streak
      } else {
        streak = 1; // streak broken or first time
      }

      db.prepare('UPDATE users SET xp = xp + ?, streak = ?, last_active = ? WHERE id = ?').run(
        xpGained,
        streak,
        today,
        req.userId
      );

      // Simple leveling curve: level = 1 + floor(xp / 100)
      const updatedUser = db.prepare('SELECT xp FROM users WHERE id = ?').get(req.userId);
      const newLevel = 1 + Math.floor(updatedUser.xp / 100);
      db.prepare('UPDATE users SET level = ? WHERE id = ?').run(newLevel, req.userId);
    }

    const user = db.prepare('SELECT username, xp, level, streak FROM users WHERE id = ?').get(req.userId);

    res.json({ isCorrect, xpGained, user });
  });

  return router;
};
