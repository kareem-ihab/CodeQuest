// Run with: node db/init.js
// Creates codequest.db, applies schema.sql, and seeds a starter skill tree.

const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'codequest.db');
const db = new Database(dbPath);

const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
db.exec(schema);

// --- Seed skill tree: Arrays -> Sorting -> Searching -> Trees -> Graphs ---
const insertTopic = db.prepare(
  'INSERT OR IGNORE INTO topics (name, prerequisite_topic_id, unlock_threshold) VALUES (?, ?, ?)'
);

const topicOrder = ['Arrays', 'Sorting', 'Searching', 'Trees', 'Graphs'];
let prevId = null;
for (const name of topicOrder) {
  const result = insertTopic.run(name, prevId, 3);
  // If it already existed, look up its id instead of using lastInsertRowid
  const row = db.prepare('SELECT id FROM topics WHERE name = ?').get(name);
  prevId = row.id;
}

// --- Seed a couple of sample problems per topic ---
const insertProblem = db.prepare(
  'INSERT INTO problems (topic_id, question, correct_answer, difficulty) VALUES (?, ?, ?, ?)'
);

const arraysTopic = db.prepare('SELECT id FROM topics WHERE name = ?').get('Arrays');
const existingProblems = db.prepare('SELECT COUNT(*) AS c FROM problems').get();

if (existingProblems.c === 0) {
  insertProblem.run(
    arraysTopic.id,
    'What is the output?\n\nconst arr = [1, 2, 3];\nconsole.log(arr[3]);',
    'undefined',
    'easy'
  );
  insertProblem.run(
    arraysTopic.id,
    'What is the time complexity of accessing an element by index in an array?',
    'O(1)',
    'easy'
  );
  insertProblem.run(
    arraysTopic.id,
    'What does arr.push(4) return if arr = [1,2,3]?',
    '4',
    'medium'
  );
}

console.log('Database initialized at', dbPath);
console.log('Seeded topics:', topicOrder.join(' -> '));
