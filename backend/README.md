# Backend: Chupuni API

Express 5 + MongoDB (Mongoose 9) API for the course learning platform.
It handles accounts, the course catalogue, registrations with register IDs,
study materials, server-marked quizzes, course rankings, learning-time
tracking for the consistency chart, and the feedback wall.

## Setup

Needs Node.js 20.12+ and MongoDB (local on `127.0.0.1:27017`, or Atlas).

```powershell
npm install
Copy-Item .env.example .env   # optional: every setting has a local default
npm run seed                  # 86 courses, 430 study materials, 860 questions
npm run seed:demo             # optional: 12 demo learners (password Demo@2026)
npm run dev                   # http://localhost:5000, restarts on changes
```

| Script | What it does |
| ------ | ------------ |
| `npm run dev` | Starts the API and restarts it when a file in `src/` is saved (`dev.js`) |
| `npm start` | Starts the API |
| `npm run seed` | Creates or updates the catalogue. Matches courses by slug, so it is safe to run again and keeps registrations and attempts. |
| `npm run seed:demo` | Removes and re-creates only the `demo_` learners and their data |
| `npm test` | Runs the tests (Vitest + Supertest) |

### Settings (`.env`)

| Variable | Default | Meaning |
| -------- | ------- | ------- |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/chupuni` | Database connection |
| `JWT_SECRET` | dev-only value | Signs the login cookie. **Required** when `NODE_ENV=production`. |
| `PORT` | `5000` | API port |
| `CLIENT_ORIGIN` | `http://localhost:5510` | Website address |
| `APP_TIMEZONE` | `Asia/Kolkata` | Time zone that decides which day learning time belongs to |

`.env` is read with Node's built-in `process.loadEnvFile` (no dotenv package)
and is ignored by git.

## API

All routes start with `/api`. Errors always look like
`{ "error": { "code", "message", "fields"?, "details"? } }`.
🔒 = needs the login cookie (`chupuni_token`, httpOnly, 7 days).

**Accounts**

| Method & path | Does |
| ------------- | ---- |
| `GET /auth/username-available?username=` | `{ available, valid }`: the live check on the sign-up form |
| `POST /auth/register` | `{ name, username, email, password }`. Username: 3–20 of a–z, 0–9, _ (unique, case-insensitive). Email: Gmail only (unique). Password: 8–72 chars with upper, lower and a digit. |
| `POST /auth/login` | `{ identifier, password }`: identifier is a username or an email |
| `POST /auth/logout` | Clears the cookie |
| `GET /auth/me` 🔒 | The logged-in user |

Register and log in allow 10 tries per 15 minutes per address.

**Catalogue** (open to everyone; includes your registration when logged in)

| Method & path | Does |
| ------------- | ---- |
| `GET /departments` | The 9 departments with course counts |
| `GET /courses?department=&q=` | Course list |
| `GET /courses/:slug` | One course |
| `GET /search?q=` | Courses, plus materials of your registered courses |

**Learning** 🔒

| Method & path | Does |
| ------------- | ---- |
| `POST /registrations` | `{ courseSlug }` → register ID `CHU-<DEPT>-<YEAR>-<00001>`. Registering twice gives `409 ALREADY_REGISTERED` with the existing ID. |
| `GET /registrations/me` | Your registrations |
| `GET /courses/:slug/materials` | The materials. Not registered → `403 NOT_REGISTERED` with the course and locked material titles in `details`. |
| `POST /courses/:slug/materials/:id/complete` | `{ done: true/false }` |

**Quiz** 🔒 (registered courses only)

| Method & path | Does |
| ------------- | ---- |
| `POST /courses/:slug/quiz-attempts` | Starts an attempt (10 random questions, no answers sent) or resumes the open one |
| `POST /quiz-attempts/:id/answers` | `{ questionId, choice }` → `{ correct, answerIndex, explanation }`. Each question can be answered once. |
| `POST /quiz-attempts/:id/submit` | Finishes and returns the result with a full review. Unanswered = wrong. |
| `GET /quiz-attempts/:id` | The attempt (or its result) |
| `GET /quiz-attempts/me?course=` | Your submitted attempts |
| `GET /courses/:slug/leaderboard` | `{ totalRanked, top: [10], me: { rank, percentile, … } }` |

Time limit: 30 s per question + 15 s grace, kept on the server. An attempt
past its time is closed with the answers it has.

**Progress** 🔒

| Method & path | Does |
| ------------- | ---- |
| `GET /progress/me` | Summary (enrolled, completed, attempts, average best, grade), one row per course (register ID, best marks and time, attempts, completion %, level, rank), recent history and weak spots |
| `POST /activity/heartbeat` | `{ courseSlug }`, sent once a minute while studying or in a quiz. Adds the time since the last beat (at most 60 s; nothing after a gap over 150 s) to today. Only counts on registered courses. |
| `GET /activity/consistency?months=12` | Daily calendar, monthly totals, streaks and today's minutes. A consistent day = 60+ minutes. |

**Feedback wall** 🔒

| Method & path | Does |
| ------------- | ---- |
| `GET /remarks` | Latest 200 remarks |
| `POST /remarks` | `{ energy 1–5, topic, tags[], text, courseSlug? }` |
| `POST /remarks/:id/plus` | Toggles your +1 |
| `DELETE /remarks/:id` | Removes your own remark |

## Rules in one place

`src/services/scoring.js` and `src/services/consistency.js` hold the rules as
plain functions (tested in `test/rules.test.js`):

- **Best attempt:** higher percentage, then less time, then earlier.
- **Rank:** competition ranking (1, 2, 2, 4); a shared rank needs the same
  percentage and the same time. Percentile = rank ÷ learners ranked, shown as
  "Top N%".
- **Completion:** 70% × materials finished + 30% once a quiz reaches 60%.
  Levels: Not started 0, Beginner 1–39, Intermediate 40–69, Advanced 70–99,
  Completed 100.
- **Grade** (average of best percentages): A+ ≥ 90, A ≥ 80, B+ ≥ 70, B ≥ 60,
  C ≥ 50, else D.

## Course content

`src/seed/data/<dept>.js` holds one file per department (`ds`, `cse`, `it`,
`ece`, `eee`, `civil`, `mech`, `csbs`, `general`). Each course has 5
materials and 10 questions. `src/seed/validate.js` checks every course before
loading: 5–10 materials of at least 110 words, at least 10 questions, each
question's `concept` matching a material title, and exactly 10 courses per
department. `npm test` runs the same check.

## Tests

`npm test` uses the local MongoDB with a separate, throw-away database per
test file (`chupuni_test_*`), dropped afterwards. Your `chupuni` data is
never touched.
