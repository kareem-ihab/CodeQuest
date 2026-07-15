-- CodeQuest database schema

CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  username      TEXT UNIQUE NOT NULL,
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  xp            INTEGER NOT NULL DEFAULT 0,
  level         INTEGER NOT NULL DEFAULT 1,
  streak        INTEGER NOT NULL DEFAULT 0,
  last_active   TEXT,                      -- date of last correct submission, for streak logic
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS topics (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  name                TEXT UNIQUE NOT NULL,
  prerequisite_topic_id INTEGER REFERENCES topics(id),
  unlock_threshold    INTEGER NOT NULL DEFAULT 3   -- # correct submissions needed to unlock next topic
);

CREATE TABLE IF NOT EXISTS problems (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  topic_id       INTEGER NOT NULL REFERENCES topics(id),
  question       TEXT NOT NULL,
  correct_answer TEXT NOT NULL,
  difficulty     TEXT NOT NULL DEFAULT 'easy'   -- easy | medium | hard
);

CREATE TABLE IF NOT EXISTS submissions (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL REFERENCES users(id),
  problem_id   INTEGER NOT NULL REFERENCES problems(id),
  is_correct   INTEGER NOT NULL,   -- 0 or 1
  submitted_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_problems_topic ON problems(topic_id);
CREATE INDEX IF NOT EXISTS idx_submissions_user ON submissions(user_id);
CREATE INDEX IF NOT EXISTS idx_submissions_problem ON submissions(problem_id);
