const express = require('express');
const { requireAuth } = require('../middleware/auth');

module.exports = function (db) {
  const router = express.Router();

  router.get('/', requireAuth, (req, res) => {
    const topics = db.prepare('SELECT * FROM topics ORDER BY id').all();

    const correctCountStmt = db.prepare(`
      SELECT COUNT(*) AS c FROM submissions s
      JOIN problems p ON p.id = s.problem_id
      WHERE s.user_id = ? AND p.topic_id = ? AND s.is_correct = 1
    `);

    const totalProblemsStmt = db.prepare(
      'SELECT COUNT(*) AS c FROM problems WHERE topic_id = ?'
    );
    const solvedCountStmt = db.prepare(`
  SELECT COUNT(DISTINCT s.problem_id) AS c FROM submissions s
  JOIN problems p ON p.id = s.problem_id
  WHERE s.user_id = ? AND p.topic_id = ? AND s.is_correct = 1
`);

    const result = topics.map((topic) => {
      let locked = false;
      if (topic.prerequisite_topic_id) {
        const prereq = topics.find((t) => t.id === topic.prerequisite_topic_id);
        const correct = correctCountStmt.get(req.userId, prereq.id).c;
        locked = correct < prereq.unlock_threshold;
      }

      const solvedCount = solvedCountStmt.get(req.userId, topic.id).c;
      const totalCount = totalProblemsStmt.get(topic.id).c;

      return { ...topic, locked, solvedCount, totalCount };
    });

    res.json(result);
  });

  // Problems for a given topic (only returns question, not the answer)
  router.get('/:topicId/problems', requireAuth, (req, res) => {
    const problems = db
      .prepare('SELECT id, question, difficulty FROM problems WHERE topic_id = ?')
      .all(req.params.topicId);
    res.json(problems);
  });

  return router;
};