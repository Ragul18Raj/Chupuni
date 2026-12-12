# CHUPUNI - WEB DEVELOPMENT RECAP
Welcome to CHUPUNI Learning Academy !!!

A pre-placement training site: courses, study notes with flashcards, a
timed quiz and a progress report. It is built with React and Vite.

## Project structure

```
frontend/                React app (Vite)
  index.html             Page shell; React draws everything inside #root
  public/                Files copied as-is (favicon)
  src/
    main.jsx             Starts React: router, toasts and login wrap the app
    App.jsx              Routes: #/auth and #/<section>
    components/          Shared pieces (top bar, side panel, pop-up, search)
    context/             Login (AuthProvider) and toast messages
    data/                Courses, quiz questions, study notes, sections
    hooks/               Reusable React hooks (saved state, timers, keys)
    lib/                 Plain logic with tests: quiz rules, report, storage
    pages/               One folder per screen: home, auth, courses,
                         study, quiz, remarks
    styles/              One CSS file per screen plus base.css
backend/                 Server-side code (empty for now)
```

## Running locally

You need Node.js 20 or newer.

```
cd frontend
npm install
npm run dev
```

Then open http://localhost:5510/

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Development server with live reload           |
| `npm test`        | Runs the unit tests (Vitest)                  |
| `npm run lint`    | Checks the code with ESLint                   |
| `npm run build`   | Production build in `frontend/dist/`          |
| `npm run preview` | Serves the production build on port 5510      |

All data (accounts, quiz history, remarks, enrolments, learned notes) is
kept in the browser's localStorage. There is no server yet, so accounts are
a demo only.
