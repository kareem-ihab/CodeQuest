# CodeQuest — Gamified Algorithm Learning Platform

A web app for practicing algorithm/coding problems with XP, levels, streaks, and a skill tree
that unlocks harder topics as you master easier ones.

## Stack

- **Backend**: Node.js + Express, SQLite (`better-sqlite3`), JWT auth
- **Frontend**: React + Vite + Tailwind (coming in step 6)

## Design decisions (change these if you want)

- **Unlock rule**: a topic unlocks once you've gotten 3 correct submissions in its prerequisite
  topic. See `unlock_threshold` in `topics` table, checked in `routes/topics.js`.
- **Streak rule**: daily streak, based on solving at least one problem correctly per calendar day.
  See the logic in `routes/submissions.js`.
- **XP curve**: `easy = 10xp, medium = 20xp, hard = 35xp`. Level = `1 + floor(xp / 100)`.

## Getting started (backend)

```bash
cd server
npm install
cp .env.example .env
# open .env and set JWT_SECRET to any long random string

npm run db:init     # creates and seeds server/db/codequest.db
npm run dev          # starts the API on http://localhost:4000
```

Verify it's running:

```bash
curl http://localhost:4000/api/health
# {"ok":true}
```

## API quick reference

| Method | Route | Auth | Purpose |
|---|---|---|---|
| POST | `/api/auth/signup` | — | Create account, returns JWT |
| POST | `/api/auth/login` | — | Login, returns JWT |
| GET | `/api/topics` | required | List topics with `locked` status for current user |
| GET | `/api/topics/:id/problems` | required | Problems in a topic |
| POST | `/api/submissions` | required | Submit an answer, get graded + XP/streak update |
| GET | `/api/leaderboard` | required | Top 20 users by XP |

For protected routes, send `Authorization: Bearer <token>` with the token from signup/login.

## Project structure

```
codequest/
├── server/
│   ├── db/
│   │   ├── schema.sql     # table definitions
│   │   └── init.js        # creates + seeds the DB
│   ├── middleware/
│   │   └── auth.js        # JWT verification
│   ├── routes/
│   │   ├── auth.js
│   │   ├── topics.js
│   │   ├── submissions.js
│   │   └── leaderboard.js
│   └── index.js           # entry point
└── client/                # React frontend (step 6 onward)
```

## What's next (see the full build process map)

1. ~~Plan & set up project~~ ✅
2. ~~Build the database~~ ✅
3. ~~Backend: authentication~~ ✅
4. ~~Backend: topics & skill tree~~ ✅
5. ~~Backend: submissions & XP~~ ✅
6. Frontend: scaffold & auth
7. Frontend: dashboard & skill tree
8. Frontend: problem & leaderboard
9. Test, polish & deploy
