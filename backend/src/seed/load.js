import { Course, Question, StudyMaterial } from '../models/index.js';

/* Puts the catalogue into the database. Safe to run again and again:
   courses are matched by slug, materials by (course, order) and questions by
   (course, text), so nothing is duplicated. Users, registrations, quiz
   attempts and remarks are never touched. Materials or questions that were
   removed from the data files are removed from the database too. */
export async function loadCatalog(catalog) {
  const totals = { courses: 0, materials: 0, questions: 0 };

  for (const c of catalog) {
    const { materials, questions, ...fields } = c;
    const course = await Course.findOneAndUpdate(
      { slug: c.slug },
      { $set: { ...fields, materialsCount: materials.length, questionsCount: questions.length } },
      { upsert: true, returnDocument: 'after', runValidators: true },
    );

    await StudyMaterial.bulkWrite(materials.map((m, i) => ({
      updateOne: { filter: { course: course._id, order: i + 1 }, update: { $set: { ...m, course: course._id, order: i + 1 } }, upsert: true },
    })));
    await StudyMaterial.deleteMany({ course: course._id, order: { $gt: materials.length } });

    await Question.bulkWrite(questions.map(q => ({
      updateOne: { filter: { course: course._id, text: q.text }, update: { $set: { ...q, course: course._id } }, upsert: true },
    })));
    await Question.deleteMany({ course: course._id, text: { $nin: questions.map(q => q.text) } });

    totals.courses += 1;
    totals.materials += materials.length;
    totals.questions += questions.length;
  }
  return totals;
}
