/* Short builders that keep the course data files readable.

   course(slug, title, domain, level, hours, description, keywords, materials, questions)
   M(title, minutes, summary, content)          one study material
   Q(concept, text, options, answer, why, snippet?)   one quiz question

   Material content is plain text: blank lines split paragraphs and lines
   starting with "- " become bullet points. A question's `concept` must be
   the title of one of the course's materials. */

export const course = (slug, title, domain, level, estimatedHours, description, keywords, materials, questions) => ({
  slug, title, domain, level, estimatedHours, description, keywords, materials, questions,
});

export const M = (title, estimatedMinutes, summary, content) => ({
  title, estimatedMinutes, summary, content: content.trim().replace(/\n[ \t]+/g, '\n'),
});

export const Q = (concept, text, options, answerIndex, explanation, snippet) => ({
  concept, text, options, answerIndex, explanation, ...(snippet ? { snippet } : {}),
});

/* Attaches the department, its card drawing and the position in the list */
export const department = (id, courses, art = id.toLowerCase()) =>
  courses.map((c, order) => ({ ...c, department: id, art: c.art ?? art, order }));
