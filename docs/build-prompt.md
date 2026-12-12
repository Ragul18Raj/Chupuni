# Build prompt: Chupuni course platform with a MongoDB backend

> Paste everything below the line into the coding agent, run from the
> repository root (`d:\HTML CSS`). First check the **Assumptions** section;
> edit anything that's wrong before you paste.

---

You are working in the Chupuni repository. `frontend/` is a React 19 + Vite 8
app (React Router 7 with `HashRouter`, Vitest, ESLint) that currently runs
entirely in the browser and saves everything to localStorage. It was written
as an HTML/CSS/JavaScript training site. `backend/` is empty.

Turn it into a **course learning platform for engineering departments**,
backed by a **Node.js + Express + MongoDB (Mongoose)** API. Keep the existing
look (black / lime theme, slide-in side panel, toasts, Ctrl+K search, keyboard
shortcuts, mobile layout) and the existing code style (small components, logic
in `src/lib/` with unit tests, comments that explain *why*).

Read `README.md`, `docs/Chupuni-App-Guide.pdf` and the code under
`frontend/src/` before you change anything. Work in the phases listed at the
end, and run the tests after every phase.

## Assumptions (made for gaps in the brief; follow them unless the user changed them)

1. **Courses:** 8 departments × their top 10 domains = **80 new courses**
   (listed below). The 6 existing demo courses stay, under a **"General"**
   department, so there are 86 in total.
2. **Sign-up** takes name, username, email, password and confirm password.
   **Login** takes *username or email* plus password.
3. The **Gmail-only rule** for sign-up email is kept (the team added it on
   purpose in commit `1996c47`).
4. **Quiz marks:** 1 mark per correct answer. Each course has a bank of
   **10 questions**, and a quiz attempt uses all 10, shuffled.
5. **"Level of course completed"** is computed from study materials finished
   and the best quiz score (formula below).
6. The **feedback wall** on the Remarks page stays, but notes are saved in
   MongoDB instead of localStorage.
7. **Lifelines** (50/50, Swap) and the **"Spot the bug"** question type are
   removed: both need answers on the client and only suit programming.
   Questions are multiple choice, optionally with a code or formula snippet.
8. **Old localStorage data is not migrated.** All data now lives in MongoDB.

## Tech and conventions

- **Backend:** Node 20+, ES modules, Express 5, Mongoose 8, `bcrypt` (cost
  12), `jsonwebtoken`, `zod` for request validation, `helmet`,
  `cookie-parser`, `express-rate-limit` (on auth routes), `dotenv`.
  Tests: Vitest + `supertest` + `mongodb-memory-server`.
- **Layout:** `backend/src/{app.js, server.js, config/, models/, routes/,
  controllers/, middleware/, services/, seed/}`, `backend/test/`.
- **Config:** `backend/.env` with `MONGODB_URI`, `JWT_SECRET`, `PORT=5000`,
  `CLIENT_ORIGIN=http://localhost:5510`. Commit a `backend/.env.example`;
  never commit `.env` (the root `.gitignore` already ignores it).
- **Dev wiring:** the frontend stays on port **5510**. Add a Vite proxy so
  `/api` goes to `http://localhost:5000`, which keeps everything same-origin
  in development (no CORS headaches, and cookies just work).
- **Auth:** a JWT in an **httpOnly, SameSite=Lax cookie** (secure in
  production), valid for 7 days. No tokens in localStorage.
- **Errors:** every error response is
  `{ error: { code, message, fields? } }`, with codes such as
  `VALIDATION_FAILED`, `USERNAME_TAKEN`, `EMAIL_TAKEN`, `INVALID_LOGIN`,
  `UNAUTHENTICATED`, `NOT_REGISTERED`, `ALREADY_REGISTERED`,
  `ATTEMPT_EXPIRED`, `ALREADY_ANSWERED`, `NOT_FOUND`. The frontend shows
  `message` and puts `fields` next to the matching inputs.
- **The server is the authority.** Never send correct answers to the client
  before the user answers. Grade, time and compute progress on the server.
- **Scripts:** root `package.json` with `npm run dev` (starts backend and
  frontend together via `concurrently`), plus `npm test` in each package and
  `npm run seed` in `backend/`.

## Data model (Mongoose)

| Model | Fields | Indexes / rules |
| --- | --- | --- |
| **User** | name, username (stored lowercase), email (lowercase), passwordHash, createdAt | unique `username`, unique `email`; `passwordHash` is `select: false` |
| **Course** | slug, title, department (`DS`, `ECE`, `IT`, `CSE`, `EEE`, `CIVIL`, `MECH`, `CSBS`, `GEN`), domain, level (`Beginner` / `Intermediate` / `Advanced`), description, keywords[], estimatedHours | unique `slug`; index `department` |
| **StudyMaterial** | course, order, title, summary, content (plain text with simple paragraphs and bullet points), estimatedMinutes | 5–10 per course; unique (`course`, `order`) |
| **Question** | course, text, snippet?, options[4], answerIndex (`select: false`), explanation (`select: false`), concept | ≥ 10 per course |
| **Registration** | **registerId**, user, course, registeredAt, completedMaterials[] (StudyMaterial ids) | unique `registerId`; unique (`user`, `course`) |
| **Counter** | `_id` (e.g. `reg-2026`), seq | used for atomic registerId sequences |
| **QuizAttempt** | user, course, registration, registerId, questionIds[], answers[{ question, choice, correct, answeredAt, secondsTaken }], startedAt, expiresAt, submittedAt, status (`in_progress` / `submitted` / `expired`), marks, totalMarks, percentage, timeTakenSec | index (`user`, `course`, `submittedAt`) |
| **Remark** | user, course? (optional), energy 1–5, topic, tags[], text (≤ 280), plusOnes[] (user ids), createdAt | index `createdAt` |

**registerId format:** `CHU-<DEPT>-<YYYY>-<5-digit sequence>`, for example
`CHU-CSE-2026-00042`. Get the number from the counter with
`findOneAndUpdate({ _id: 'reg-<YYYY>' }, { $inc: { seq: 1 } }, { upsert: true, new: true })`,
so two registrations at the same moment can never get the same id. If the
unique (`user`, `course`) index throws a duplicate-key error, return
`409 ALREADY_REGISTERED` along with the existing registration.

## API (all under `/api`; everything except auth and the catalogue needs login)

| Method & path | Does |
| --- | --- |
| `POST /auth/register` | Body `{ name, username, email, password }`. Validates the rules below, hashes the password, sets the cookie, returns the user. |
| `GET /auth/username-available?username=` | `{ available: boolean }`, used for live feedback on the sign-up form (debounced 400 ms). |
| `POST /auth/login` | Body `{ identifier, password }`, where identifier is a username or an email. Gives the same `INVALID_LOGIN` error for an unknown user and a wrong password. Rate limit: 10 tries per 15 minutes per IP. |
| `POST /auth/logout` · `GET /auth/me` | Clear the cookie · return the current user (or `401`). |
| `GET /departments` | The 9 departments with course counts. |
| `GET /courses?department=&q=` | The catalogue. When logged in, each course also has `registration: { registerId, registeredAt } \| null`. |
| `GET /courses/:slug` | One course, with its materials count and question count. |
| `POST /registrations` | Body `{ courseSlug }`. Creates the registration and returns `{ registerId, course, registeredAt }`. |
| `GET /registrations/me` | The user's registrations with their courses. |
| `GET /courses/:slug/materials` | The full materials if registered. Otherwise `403 NOT_REGISTERED` with `{ course, materialTitles[] }`, so the page can show a locked preview. |
| `POST /courses/:slug/materials/:id/complete` | Body `{ done: boolean }`. Marks a material finished or not. Needs a registration. |
| `POST /courses/:slug/quiz-attempts` | Needs a registration (else `403 NOT_REGISTERED`). Creates an attempt with the questions shuffled and `expiresAt = startedAt + questions × 30 s + 15 s`. Returns the attempt id, `expiresAt` and the questions **without answers**. If the user has an unfinished, unexpired attempt for this course, returns that one instead. |
| `POST /quiz-attempts/:id/answers` | Body `{ questionId, choice }`. Records the answer once (`409 ALREADY_ANSWERED` after that), rejects late answers (`ATTEMPT_EXPIRED`), and returns `{ correct, answerIndex, explanation }` so the existing per-question feedback still works. |
| `POST /quiz-attempts/:id/submit` | Finishes the attempt. Unanswered questions count as wrong. Saves marks, totalMarks, percentage, timeTakenSec and submittedAt. Returns the result with a review of every question. Calling it again returns the same result. |
| `GET /quiz-attempts/me?course=` | The user's attempts, newest first. |
| `GET /progress/me` | Everything the Remarks page needs (described below). |
| `GET /remarks` · `POST /remarks` · `POST /remarks/:id/plus` · `DELETE /remarks/:id` | The feedback wall. Only the author can delete; +1 toggles once per user. |

### Validation rules (server is the authority; the client repeats them for instant feedback)

- **name:** 2–60 characters, trimmed.
- **username:** 3–20 characters, `^[a-z0-9_]+$` after lower-casing, must not
  already exist, and is compared case-insensitively.
- **email:** a valid Gmail address (`@gmail.com`), unique, case-insensitive.
- **password:** 8–72 characters, with at least one uppercase letter, one
  lowercase letter and one number. (72 is bcrypt's limit.)
- **confirm password:** checked on the client only.

## Scoring, time and completion level (put these in `backend/src/services/` with unit tests)

- **Marks** = number of correct answers. **percentage** =
  `round(marks / totalMarks × 100)`. **timeTakenSec** = submittedAt −
  startedAt, capped at the time limit.
- **Best attempt** for a course is the highest percentage. If two attempts
  tie, the one with the lower `timeTakenSec` wins.
- **A course quiz is passed** when the best percentage is 60% or more.
- **Completion %** = `round(materialsDone / materialsTotal × 70) + (quizPassed ? 30 : 0)`.
- **Level:**

| Completion % | Level |
| --- | --- |
| 0 | Not started |
| 1–39 | Beginner |
| 40–69 | Intermediate |
| 70–99 | Advanced |
| 100 | Completed |

## Course catalogue to seed (80 new courses + the existing 6)

| Dept | Top 10 domains → one course each |
| --- | --- |
| **Data Science (DS)** | Python for Data Science · Statistics & Probability · Data Wrangling with Pandas · Data Visualization · Machine Learning · Deep Learning · Natural Language Processing · Computer Vision · Big Data with Apache Spark · MLOps & Model Deployment |
| **CSE** | Data Structures & Algorithms · Object-Oriented Programming in Java · Database Management Systems · Operating Systems · Computer Networks · Computer Architecture & Organization · Software Engineering · Compiler Design · Artificial Intelligence · Distributed Systems |
| **IT** | Cloud Computing · DevOps & CI/CD · Linux System Administration · Cyber Security & Ethical Hacking · Mobile App Development · Full Stack Development (MERN) · Internet of Things · Blockchain Fundamentals · UI/UX Design · Software Testing & QA |
| **ECE** | Analog Electronics · Digital Electronics · Signals & Systems · Digital Signal Processing · Communication Systems · VLSI Design · Embedded Systems · Microprocessors & Microcontrollers · Antennas & Wave Propagation · Wireless & 5G Communication |
| **EEE** | Electrical Circuit Analysis · Electrical Machines · Power Systems · Power Electronics · Control Systems · Renewable Energy Systems · Electric Vehicle Technology · Smart Grid · Electrical Measurements & Instrumentation · High Voltage Engineering |
| **CIVIL** | Engineering Mechanics · Strength of Materials · Structural Analysis · Concrete Technology & RCC Design · Geotechnical Engineering · Surveying & GIS · Transportation Engineering · Environmental Engineering · Construction Management · Building Design with AutoCAD & BIM |
| **MECH** | Engineering Thermodynamics · Fluid Mechanics · Theory of Machines · Manufacturing Processes · Heat & Mass Transfer · Machine Design · CAD/CAM · Robotics & Automation · Automobile Engineering · Industrial Engineering & Lean Manufacturing |
| **CSBS** | Business Communication · Financial Management & Accounting · Marketing Management · Operations Research · Business Analytics · IT Project Management · Fundamentals of Economics · Design Thinking · Enterprise Systems (ERP) · Innovation & Entrepreneurship |
| **General (GEN)** | The 6 existing courses from `frontend/src/data/courses.js`. **Web Development 101** reuses the existing HTML/CSS/JS notes (`study.js`) as its materials and the best 10 questions from `questions.js` (multiple-choice and output types only). |

**Content requirements for the seed** (`backend/src/seed/data/<dept>.js`,
one file per department, so the work can be checked department by
department):

- Every course has a description of 1–2 sentences, a level, keywords and
  estimated hours.
- Every course has **5–10 study materials**, in a logical teaching order.
  Each has a title, a 1-sentence summary and 150–300 words of accurate,
  exam-relevant content (definitions, key formulas or rules, a worked example
  where it fits) and estimated minutes.
- Every course has **10 multiple-choice questions** with exactly 4 options,
  one correct `answerIndex`, a 1–2 sentence explanation and a `concept` that
  matches a material title.
- No lorem ipsum, no placeholder text, and no duplicate questions within a
  course. Content must be technically correct at undergraduate engineering
  level.
- `npm run seed` must be **idempotent**: it upserts by course slug and by
  (course, order) or (course, text), so running it twice gives no duplicates
  and doesn't delete users, registrations or attempts.
- Add a **seed validation test** that fails if any course has fewer than 5
  or more than 10 materials, fewer than 10 questions, an `answerIndex`
  outside 0–3, a duplicate slug, or a question `concept` with no matching
  material.

## Frontend changes (`frontend/src/`)

**Branding and copy** (it's a course platform, not an HTML/CSS site):

- `TopBar`: subtitle becomes "Course Learning Platform"; the "Best quiz"
  badge comes from the API.
- `Stage`: the welcome text, the code stickers and the ticker become
  course-platform themed (for example "Learn · Register · Practise · Test ·
  Grow").
- `index.html`: update the meta description.
- `sections.jsx`: update the menu descriptions to match the new pages.
- Remove the HTML/CSS/JS-only data files once their content has moved into
  the seed: `data/questions.js`, `data/study.js`, `data/topics.js` and
  `data/courses.js` (the catalogue now comes from the API).

**API layer:**

- Add `src/lib/api.js`: a `fetch` wrapper with `credentials: 'include'`
  that turns the error format into a thrown `ApiError` (with code, message
  and fields).
- Add a `useApi`-style hook with loading, error and data states plus a
  `reload` function. Use it everywhere server data is shown.
- `lib/storage.js` and `useStore` are no longer used for data. Remove them,
  or keep them only for UI preferences.

**Auth (`pages/auth/`, `context/AuthProvider.jsx`):**

- **Sign-up form:** Full name, Username (live "available" / "taken" check),
  Email, Password, Confirm password.
- **Login form:** "Username or email", then Password.
- `AuthProvider` loads the user from `GET /auth/me` on start-up (show a small
  loading state, not a flash of "Log in").
- Remove the PBKDF2 code from `lib/accounts.js`; keep `validateAuth`,
  updated for the username field.
- Add a `RequireAuth` wrapper. Study, Quiz and Remarks ask the user to log
  in, with a button to `#/auth` that comes back to the same section
  afterwards. Courses can be browsed while logged out, but **Register** sends
  the user to log in first.

**Page 1: Courses (contents):**

- Department tabs (All + 9 departments), domain/search filter, and course
  cards showing department, domain, level, number of materials and hours.
- **Register** opens a confirm pop-up (no extra form fields; the account
  already has the details). On success it shows the **register ID**
  prominently with a copy button, and the card shows "✓ Registered · CHU-…".
- "Continue learning" shows the most recently registered course, its
  completion % and level, and links to its study materials.

**Page 2: Study Material:**

- A course picker listing all courses, grouped by department, with
  registered courses first and marked.
- **If the chosen course is not registered**, show a clear **warning
  banner**: "You are not registered for *<course>*. Register to unlock its
  study materials and quiz." Include a **Register now** button that does the
  registration right there, then loads the materials. Show only the locked
  material titles as a preview. The API must also refuse (`403`); the
  warning is not just a UI check.
- When registered: materials in order, each with "Mark as finished", a
  progress bar for the course, and flashcards made from the materials (title
  on the front, summary on the back).
- Keep the `?course=<slug>&material=<id>` deep link (adapt
  `useLinkedParam`) so quiz review can link to the right material.

**Page 3: Quiz:**

- The setup screen lists **only the user's registered courses**, with each
  one's best score and attempt count. If there are none, show the same "not
  registered" warning with a link to Courses.
- Starting a quiz calls `POST /courses/:slug/quiz-attempts`. Answering calls
  `POST /quiz-attempts/:id/answers` and shows right/wrong plus the
  explanation from the response.
- Keep the per-question 25 s timer, the streak display and the keyboard
  shortcuts. The overall deadline is the server's `expiresAt`; show it, and
  auto-submit when it passes.
- Closing the panel mid-quiz pauses only the on-screen timer; the server
  deadline keeps running, and the setup screen should say so. Reopening
  resumes the same attempt (the server returns the unfinished one).
- **Result screen:** marks / total, percentage, time taken, best score for
  this course and a review list. Each missed question links to the study
  material for its `concept`.
- Adapt `lib/quizRound.js`: the reducer keeps screen and flow state, but
  correctness comes from the server. Delete the lifeline and bug-question
  code and update `quizRound.test.js`.

**Page 4: Remarks (progress dashboard)** — from `GET /progress/me`:

- **Summary:** number of courses enrolled, courses completed, average best
  score, total quiz attempts, and an overall grade (keep `gradeFor`).
- **Per-course table / cards:** course, department, **register ID**,
  registered date, materials finished (x / y), **best marks** (marks / total
  and %), best time, number of attempts, last attempt date, completion % and
  **level** (badge in the level colours).
- **Attempt history:** the existing `ScoreTrail` chart over all attempts,
  plus a list for the selected course (date, marks, %, time).
- Weak spots: concepts missed most across attempts, linking to their
  materials.
- The feedback wall stays, now served by the `/remarks` endpoints.

**Search (Ctrl+K):** search courses (title, department, domain, keywords)
and the user's registered materials, using the API. Debounce the search by
200 ms.

## Definition of done (check every item, and report any you could not)

1. `npm run seed` loads 86 courses, 430–860 materials and ≥ 860 questions.
   Running it twice changes nothing.
2. Sign-up rejects a taken username, a taken email (any letter case), a
   non-Gmail address, a weak password and a mismatched confirm, each with
   the message shown next to its field. Login works with the username *and*
   with the email.
3. Two registrations for the same user and course → one registration, and
   the second request gets `409` with the same `registerId`. Registrations
   from different users get different, sequential IDs.
4. The Study page for an unregistered course shows the warning, and
   `GET /courses/:slug/materials` returns `403` there. After "Register now",
   the materials load without a page reload.
5. A quiz can only be started for a registered course. Questions arrive
   without answers. Answering twice or after `expiresAt` is rejected.
   Submitting saves marks, percentage, time and date to MongoDB (check it in
   `mongosh` or Compass).
6. The Remarks page shows, for each registered course, its quiz marks, the
   number of courses enrolled and the completion level, and these match the
   database.
7. Logging out and back in, refreshing, or using another browser shows the
   same data: nothing user-specific is left in localStorage.
8. `npm test` passes in both `backend/` and `frontend/`. Backend tests cover
   auth, registration (including concurrent registration), the materials
   403, quiz grading and expiry, the progress maths, and seed validation.
   `npm run lint` and `npm run build` pass.
9. Manual pass in the browser: desktop and a 390 px phone width, keyboard
   shortcuts (1–4, Esc, Ctrl+K, quiz keys), and no console errors.
10. `README.md` is updated with: MongoDB set-up (local or Atlas), `.env`
    set-up, `npm run seed`, `npm run dev` (both servers), the API table and
    the new project structure. Update `backend/README.md` too.

## Work in this order (run the tests at the end of each phase)

1. Backend skeleton: config, database connection, error handling, health
   route `GET /api/health`, test set-up with `mongodb-memory-server`.
2. Auth: User model, register, login, logout, me, username check, tests.
3. Catalogue and seed: models, department data files, idempotent seed, seed
   validation test.
4. Registration with registerId, then study materials (403 rule,
   completion), with tests.
5. Quiz attempts (create, answer, submit, expiry), the progress service,
   remarks wall, tests.
6. Frontend: API layer and auth, then Courses, Study, Quiz, Remarks, search
   and branding. Update the frontend tests.
7. Root scripts, Vite proxy, README files, and the full definition-of-done
   check.

Don't stop at a half-finished phase. If a requirement is unclear or two
requirements conflict, choose the option closest to this brief, write it
down, and list every such decision in your final summary.
