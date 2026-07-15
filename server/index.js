require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'db', 'codequest.db');
const db = new Database(dbPath);

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth')(db));
app.use('/api/topics', require('./routes/topics')(db));
app.use('/api/submissions', require('./routes/submissions')(db));
app.use('/api/leaderboard', require('./routes/leaderboard')(db));
app.use('/api/profile', require('./routes/profile')(db));

app.get('/api/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`CodeQuest API running on http://localhost:${PORT}`);
});
