import { DEPARTMENT_IDS, LEVELS } from '../departments.js';

export const MIN_MATERIALS = 5;
export const MAX_MATERIALS = 10;
export const MIN_QUESTIONS = 10;
export const MIN_WORDS = 110;

const words = text => text.split(/\s+/).filter(Boolean).length;

/* Checks the whole catalogue before it goes into the database.
   Returns a list of problems; an empty list means it is fine. */
export function validateCatalog(courses) {
  const problems = [];
  const slugs = new Set();

  for (const c of courses) {
    const where = `${c.slug ?? '(no slug)'}`;
    const bad = text => problems.push(`${where}: ${text}`);

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug ?? '')) bad('slug must be lower-case words joined by dashes');
    if (slugs.has(c.slug)) bad('duplicate slug');
    slugs.add(c.slug);
    if (!DEPARTMENT_IDS.includes(c.department)) bad(`unknown department ${c.department}`);
    if (!LEVELS.includes(c.level)) bad(`unknown level ${c.level}`);
    for (const field of ['title', 'domain', 'description']) if (!c[field]?.trim()) bad(`missing ${field}`);
    if (!(c.estimatedHours > 0)) bad('estimatedHours must be positive');
    if (!c.keywords?.length) bad('needs keywords');

    const materials = c.materials ?? [];
    if (materials.length < MIN_MATERIALS || materials.length > MAX_MATERIALS) {
      bad(`has ${materials.length} materials (needs ${MIN_MATERIALS}–${MAX_MATERIALS})`);
    }
    const titles = new Set();
    for (const m of materials) {
      if (titles.has(m.title)) bad(`duplicate material title "${m.title}"`);
      titles.add(m.title);
      if (!m.summary?.trim()) bad(`material "${m.title}" has no summary`);
      if (words(m.content ?? '') < MIN_WORDS) bad(`material "${m.title}" is only ${words(m.content ?? '')} words`);
      if (!(m.estimatedMinutes > 0)) bad(`material "${m.title}" needs estimatedMinutes`);
    }

    const questions = c.questions ?? [];
    if (questions.length < MIN_QUESTIONS) bad(`has ${questions.length} questions (needs ${MIN_QUESTIONS}+)`);
    const texts = new Set();
    for (const q of questions) {
      const label = `question "${q.text?.slice(0, 50)}"`;
      if (texts.has(q.text)) bad(`duplicate ${label}`);
      texts.add(q.text);
      if (q.options?.length !== 4) bad(`${label} needs exactly 4 options`);
      else if (new Set(q.options).size !== 4) bad(`${label} has repeated options`);
      if (!Number.isInteger(q.answerIndex) || q.answerIndex < 0 || q.answerIndex > 3) bad(`${label} answer must be 0–3`);
      if (!q.explanation?.trim()) bad(`${label} needs an explanation`);
      if (!titles.has(q.concept)) bad(`${label} concept "${q.concept}" matches no material title`);
    }
  }

  for (const id of DEPARTMENT_IDS.filter(d => d !== 'GEN')) {
    const count = courses.filter(c => c.department === id).length;
    if (count !== 10) problems.push(`department ${id} has ${count} courses (needs 10)`);
  }
  return problems;
}

export function catalogStats(courses) {
  const materials = courses.flatMap(c => c.materials);
  const counts = materials.map(m => words(m.content));
  return {
    courses: courses.length,
    materials: materials.length,
    questions: courses.reduce((s, c) => s + c.questions.length, 0),
    averageWords: Math.round(counts.reduce((a, b) => a + b, 0) / counts.length),
    minWords: Math.min(...counts),
  };
}
