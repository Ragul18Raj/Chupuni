# Chupuni Course Learning Platform

A course learning platform for engineering students. Learners sign up,
register for courses from eight departments, read each course's study
materials, take timed quizzes, and follow their marks, completion level,
**rank in each course** and **learning consistency** on the Remarks page.

- **Frontend:** React 19 + Vite 8 (`frontend/`)
- **Backend:** Node.js + Express 5 + MongoDB with Mongoose (`backend/`)

---

## Features

| Section | What you can do |
| ------- | --------------- |
| **Log in / Sign up** | Sign up with name, a unique username (checked live as you type), a Gmail address and a password (8+ characters with uppercase, lowercase and a number). Log in with your username **or** email. Passwords are hashed with bcrypt; the session is an httpOnly cookie that lasts 7 days. |
| **01 · Courses** | 86 courses: 10 domains in each of Data Science, CSE, IT, ECE, EEE, Civil, Mech and CSBS, plus 6 General courses. Filter by department or "My courses", search, open a course and **register**. Each registration gets a register ID such as `CHU-CSE-2026-00042`. |
| **02 · Study Material** | 5 study materials per course (the API allows 5–10). Read them in order, mark each one finished, or practise with flashcards. Opening a course you are not registered for shows a **warning** with the locked material titles and a *Register now* button. |
| **03 · Quiz** | Quizzes for your registered courses only: 10 random questions, 1 mark each, 30 seconds a question plus 15 s grace. The server keeps the clock, marks every answer, and stores each attempt with its marks and time taken. At zero the attempt is submitted automatically. |
| **04 · Remarks** | Report card (grade, trainer's note, totals), a table of your courses (register ID, best marks, time, attempts, completion % and level, rank), the **course ranking**, the **consistency chart**, score trail, weak spots and a shared feedback wall. |

### Course ranking

Each learner is ranked on each course by their **best** submitted attempt:
higher percentage first, then less time taken, then whoever got there first.
Equal percentage and equal time share a rank (1, 2, 2, 4). The Remarks page
shows your rank ("#2 of 7"), your percentile ("Top 29%") and the top 10
learners, with you highlighted (added below the top 10 if you're not in it).

### Consistency chart

While you read study materials or take a quiz on a registered course, the page
sends a heartbeat to the server once a minute, but only if the tab is visible
and you clicked, typed or scrolled in the last 3 minutes. The server adds up
the real time between beats, at most 60 s each, so an open but forgotten tab
or two tabs at once don't count extra. A **consistent day** is a day with
**at least 1 hour** of learning. Remarks shows:

- a 12-month calendar heatmap (one square per day, brighter = more minutes)
- consistent days per month (bar chart, with a table view)
- current and longest streak of consistent days, and today's minutes out of 60

Days are counted in the `APP_TIMEZONE` time zone (default `Asia/Kolkata`).

### Completion levels

Completion = **70%** for reading (finished materials ÷ all materials) +
**30%** once a quiz attempt reaches the 60% pass mark.

| Completion | Level |
| ---------- | ----- |
| 0% | Not started |
| 1–39% | Beginner |
| 40–69% | Intermediate |
| 70–99% | Advanced |
| 100% | Completed |

---

## Getting started

You need **Node.js 20.12 or newer** (`node -v`) and **MongoDB** running on
`127.0.0.1:27017` (MongoDB Community Server, or a MongoDB Atlas connection
string in `backend/.env`).

```powershell
# 1. install both apps (first time only)
npm run install:all

# 2. optional: settings. Copy the example and edit it.
#    Without a .env file the defaults below are used.
Copy-Item backend/.env.example backend/.env

# 3. load the 86 courses, their study materials and quiz questions
npm run seed

# 4. optional: 12 demo learners with a year of history, so rankings and the
#    consistency chart have something to show
npm run seed:demo

# 5. start the API (port 5000) and the website (port 5510) together
npm run dev
```

Open **http://localhost:5510/**. Press `Ctrl + C` to stop both servers.

**Demo logins** (after `npm run seed:demo`): usernames `demo_asha`,
`demo_rohan`, `demo_priya`, `demo_karthik`, `demo_meera`, `demo_arjun`,
`demo_divya`, `demo_vikram`, `demo_sneha`, `demo_farhan`, `demo_lakshmi`,
`demo_nikhil`, all with the password `Demo@2026`. Running `seed:demo` again
replaces only these `demo_` accounts; real accounts are never touched.

> Don't open `frontend/index.html` directly or with Live Server: the page will
> be blank. The app has to run through Vite, which also forwards `/api`
> requests to the backend.

### All commands (from the project root)

| Command | What it does |
| ------- | ------------ |
| `npm run install:all` | Installs the backend and frontend packages |
| `npm run seed` | Loads or updates the course catalogue (safe to run again) |
| `npm run seed:demo` | Adds or resets the 12 demo learners |
| `npm run dev` | Starts the API and the website together |
| `npm test` | Runs the backend and frontend tests |
| `npm run build` | Builds the website into `frontend/dist/` |

Inside `frontend/` you can also run `npm run lint` and `npm run preview`;
inside `backend/`, `npm start` runs the API without restarting on changes.

### Troubleshooting

**"Port 5510 (or 5000) is already in use".** The app is already running,
maybe in another terminal. Stop it there with `Ctrl + C`, or in PowerShell:

```powershell
Get-NetTCPConnection -LocalPort 5510 -State Listen | Select-Object OwningProcess
Stop-Process -Id (Get-NetTCPConnection -LocalPort 5510 -State Listen).OwningProcess -Force
```

Use `5000` instead of `5510` for the API.

**"Can't reach the server"** on a page. The website is running but the API
isn't. Start it with `npm run dev` (from the root) or `npm run dev` inside
`backend/`, and check that MongoDB is running.

---

## Project structure

```
package.json             Root scripts: install:all, seed, dev, test, build
scripts/dev.mjs          Runs the API and the website together
backend/                 Express + MongoDB API (see backend/README.md)
  src/models/            User, Course, StudyMaterial, Question, Registration,
                         QuizAttempt, ActivityDay, Remark
  src/routes/            auth, catalog, learning, quiz, progress, remarks
  src/services/          Rules: scoring, ranking, consistency, quiz, progress
  src/seed/              Course data (one file per department) and the loaders
  test/                  API and rule tests (use a throw-away test database)
frontend/
  vite.config.js         Port 5510; forwards /api to http://localhost:5000
  src/
    lib/api.js           fetch wrapper: errors, cookies, "refresh after change"
    hooks/useApi.js      Loads a GET route and keeps it fresh
    hooks/useActivityHeartbeat.js  Learning-time heartbeat
    context/             Who is logged in (AuthProvider) and toast messages
    components/          Top bar, side panel, pop-up, search, login gate
    pages/
      auth/              Log in / sign up
      courses/           Department tabs, course cards, course + register pop-up
      study/             Material list, reader, flashcards, not-registered warning
      quiz/              Course picker, questions, timer, result and review
      remarks/           Report card, course table, leaderboard, consistency
                         chart, score trail, feedback wall
    styles/              One CSS file per screen, plus base.css
docs/                    build-prompt.md (the spec), Chupuni-App-Guide.pdf
```

## Status

- ✅ Backend: 29 tests pass (rules, API, seed data)
- ✅ Frontend: 11 tests, lint and build pass; tested end to end in Chrome at desktop and phone width
- ⚠️ `docs/Chupuni-App-Guide.pdf` describes the earlier browser-only version and is out of date
