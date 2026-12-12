import mongoose from 'mongoose';

const { Schema } = mongoose;

const registrationSchema = new Schema({
  registerId: { type: String, required: true, unique: true }, // CHU-CSE-2026-00042
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  registeredAt: { type: Date, default: Date.now },
  completedMaterials: [{ type: Schema.Types.ObjectId, ref: 'StudyMaterial' }],
});
// one registration per learner per course, even if two requests race
registrationSchema.index({ user: 1, course: 1 }, { unique: true });

export const Registration = mongoose.model('Registration', registrationSchema);

/* Hands out increasing numbers, one sequence per name (e.g. "reg-2026").
   $inc on a single document is atomic, so no two callers get the same number. */
const counterSchema = new Schema({ _id: String, seq: { type: Number, default: 0 } });
export const Counter = mongoose.model('Counter', counterSchema);
