import mongoose from 'mongoose';
import { DEPARTMENT_IDS, LEVELS } from '../departments.js';

const { Schema } = mongoose;

const courseSchema = new Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  department: { type: String, required: true, enum: DEPARTMENT_IDS, index: true },
  domain: { type: String, required: true },
  level: { type: String, required: true, enum: LEVELS },
  description: { type: String, required: true },
  keywords: [String],
  estimatedHours: { type: Number, required: true },
  art: String, // picks the drawing on the course card
  order: Number, // position inside its department
  // counts kept up to date by the seed script, so lists need no extra queries
  materialsCount: { type: Number, default: 0 },
  questionsCount: { type: Number, default: 0 },
});

export const Course = mongoose.model('Course', courseSchema);

const materialSchema = new Schema({
  course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  order: { type: Number, required: true },
  title: { type: String, required: true },
  summary: { type: String, required: true },
  // plain text: paragraphs split by blank lines, bullet lines start with "- "
  content: { type: String, required: true },
  estimatedMinutes: { type: Number, required: true },
});
materialSchema.index({ course: 1, order: 1 }, { unique: true });

export const StudyMaterial = mongoose.model('StudyMaterial', materialSchema);

const questionSchema = new Schema({
  course: { type: Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
  text: { type: String, required: true },
  snippet: String, // optional code or formula shown under the question
  options: {
    type: [String],
    validate: { validator: list => list.length === 4, message: 'A question needs exactly 4 options.' },
  },
  // never sent to the browser before the learner has answered
  answerIndex: { type: Number, required: true, min: 0, max: 3, select: false },
  explanation: { type: String, required: true, select: false },
  concept: { type: String, required: true }, // title of the material it tests
});
questionSchema.index({ course: 1, text: 1 }, { unique: true });

export const Question = mongoose.model('Question', questionSchema);
