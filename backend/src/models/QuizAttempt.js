import mongoose from 'mongoose';

const { Schema } = mongoose;

const answerSchema = new Schema({
  question: { type: Schema.Types.ObjectId, ref: 'Question', required: true },
  choice: { type: Number, required: true }, // -1 = the question's timer ran out
  correct: { type: Boolean, required: true },
  answeredAt: { type: Date, required: true },
  secondsTaken: { type: Number, required: true },
}, { _id: false });

const attemptSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  registration: { type: Schema.Types.ObjectId, ref: 'Registration', required: true },
  registerId: { type: String, required: true },
  questionIds: [{ type: Schema.Types.ObjectId, ref: 'Question' }],
  answers: [answerSchema],
  startedAt: { type: Date, required: true },
  expiresAt: { type: Date, required: true },
  submittedAt: Date,
  status: { type: String, enum: ['in_progress', 'submitted'], default: 'in_progress' },
  marks: Number,
  totalMarks: Number,
  percentage: Number,
  timeTakenSec: Number,
});
attemptSchema.index({ user: 1, course: 1, submittedAt: -1 });
attemptSchema.index({ course: 1, status: 1 });

export const QuizAttempt = mongoose.model('QuizAttempt', attemptSchema);
