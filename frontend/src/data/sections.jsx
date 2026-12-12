import { lazy } from 'react';

/* The four menu buttons. Each page is loaded only when it is first opened.
   To add a section: create its page, then add one entry here. */
export const SECTIONS = [
  {
    id: 'courses', num: '01', title: 'Courses', desc: '86 courses across 8 departments',
    icon: <path d="M4 5h16v11H4zM2 19h20" />,
    Page: lazy(() => import('../pages/courses/CoursesPage.jsx')),
  },
  {
    id: 'study', num: '02', title: 'Study Material', desc: 'Read the materials of your courses',
    icon: <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7" />,
    Page: lazy(() => import('../pages/study/StudyPage.jsx')),
  },
  {
    id: 'quiz', num: '03', title: 'Quiz', desc: 'Timed quizzes, marked and ranked',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01" />
      </>
    ),
    Page: lazy(() => import('../pages/quiz/QuizPage.jsx')),
  },
  {
    id: 'remarks', num: '04', title: 'Remarks', desc: 'Marks, ranks, consistency, feedback',
    icon: <path d="M4 5h16v11H9l-5 4z" />,
    Page: lazy(() => import('../pages/remarks/RemarksPage.jsx')),
  },
];
