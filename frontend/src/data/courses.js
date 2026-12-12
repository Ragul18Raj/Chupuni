/* Add a course here and it appears in the grid, the filters, the enrolment
   form and the Ctrl+K search. `art` picks a drawing in CourseArt.jsx. */

export const CATEGORIES = [
  { id: 'all', name: 'All courses' },
  { id: 'science', name: 'Science' },
  { id: 'math', name: 'Mathematics' },
  { id: 'technology', name: 'Technology' },
  { id: 'astrology', name: 'Astrology' },
  { id: 'criminology', name: 'Criminology' },
  { id: 'business', name: 'Business' },
];

export const COURSES = [
  {
    title: 'Everyday Algebra', category: 'math', art: 'math',
    artTitle: ['MATH', 'IN MOTION'], rating: 4.9, lessons: 8, level: 'Beginner',
    text: 'Make sense of numbers, patterns and the world around you.',
    keywords: 'mathematics everyday algebra numbers equations beginner',
  },
  {
    title: 'Foundations of Biology', category: 'science', art: 'biology',
    artTitle: ['LIFE,', 'UNFOLDED'], rating: 4.8, lessons: 12, level: 'Beginner',
    text: 'Discover the tiny systems that make every living thing work.',
    keywords: 'science biology foundations cell nature life',
  },
  {
    title: 'Web Development 101', category: 'technology', art: 'tech',
    artTitle: ['BUILD', 'THE WEB'], rating: 4.9, lessons: 16, level: 'Beginner',
    text: 'Turn your ideas into beautiful, working websites from scratch.',
    keywords: 'technology web development coding html css websites digital',
  },
  {
    title: 'Reading the Night Sky', category: 'astrology', art: 'astro',
    artTitle: ['LOOK', 'UPWARD'], rating: 4.7, lessons: 10, level: 'Beginner',
    text: 'Explore constellations, celestial cycles and astrology traditions.',
    keywords: 'astrology astronomy zodiac stars sky constellations',
  },
  {
    title: 'Inside Criminology', category: 'criminology', art: 'crime',
    artTitle: ['SEEK', 'THE WHY'], rating: 4.8, lessons: 14, level: 'Beginner',
    text: 'Understand crime, justice and the evidence behind investigations.',
    keywords: 'criminology crime justice investigation forensic society',
  },
  {
    title: 'Personal Finance Basics', category: 'business', art: 'business',
    artTitle: ['MONEY,', 'MADE CLEAR'], rating: 4.9, lessons: 9, level: 'Beginner',
    text: 'Build a healthier relationship with saving, spending and planning.',
    keywords: 'business finance personal money confidence budgeting',
  },
];

export const categoryName = id => CATEGORIES.find(c => c.id === id).name;
