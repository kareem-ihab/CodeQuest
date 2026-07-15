const express = require('express');
const { requireAuth } = require('../middleware/auth');

module.exports = function (db) {
  const router = express.Router();

  router.get('/', requireAuth, (req, res) => {
    const user = db
      .prepare('SELECT username, email, xp, level, streak, created_at FROM users WHERE id = ?')
      .get(req.userId);

    const totalSolved = db
      .prepare(`
        SELECT COUNT(DISTINCT problem_id) AS c FROM submissions
        WHERE user_id = ? AND is_correct = 1
      `)
      .get(req.userId).c;

    const totalProblems = db.prepare('SELECT COUNT(*) AS c FROM problems').get().c;

    // Per-topic progress, for the stat bars
    const topics = db.prepare('SELECT id, name FROM topics ORDER BY id').all();
    const topicSolvedStmt = db.prepare(`
      SELECT COUNT(DISTINCT s.problem_id) AS c FROM submissions s
      JOIN problems p ON p.id = s.problem_id
      WHERE s.user_id = ? AND p.topic_id = ? AND s.is_correct = 1
    `);
    const topicTotalStmt = db.prepare('SELECT COUNT(*) AS c FROM problems WHERE topic_id = ?');

    const topicProgress = topics.map((t) => {
      const solved = topicSolvedStmt.get(req.userId, t.id).c;
      const total = topicTotalStmt.get(t.id).c;
      return { name: t.name, solved, total };
    });

    // Achievements, calculated fresh from real data every time
    const achievements = [];

    achievements.push({
      title: 'First Blood',
      desc: 'Solve your first problem',
      icon: 'fa-solid fa-bolt',
      unlocked: totalSolved >= 1,
    });

    achievements.push({
      title: 'Halfway Hero',
      desc: 'Solve 50% of all problems',
      icon: 'fa-solid fa-star',
      unlocked: totalProblems > 0 && totalSolved / totalProblems >= 0.5,
    });

    achievements.push({
      title: 'Completionist',
      desc: 'Solve every problem in CodeQuest',
      icon: 'fa-solid fa-trophy',
      unlocked: totalProblems > 0 && totalSolved === totalProblems,
    });

    achievements.push({
      title: '3-Day Streak',
      desc: 'Keep a 3-day solving streak',
      icon: 'fa-solid fa-fire',
      unlocked: user.streak >= 3,
    });

    achievements.push({
      title: '7-Day Streak',
      desc: 'Keep a 7-day solving streak',
      icon: 'fa-solid fa-fire',
      unlocked: user.streak >= 7,
    });

    topicProgress.forEach((t) => {
      achievements.push({
        title: `${t.name} Master`,
        desc: `Solve every problem in ${t.name}`,
        icon: 'fa-solid fa-crown',
        unlocked: t.total > 0 && t.solved === t.total,
      });
    });

    res.json({
      username: user.username,
      email: user.email,
      xp: user.xp,
      level: user.level,
      streak: user.streak,
      joinedAt: user.created_at,
      totalSolved,
      totalProblems,
      topicProgress,
      achievements,
    });
  });

  return router;
};