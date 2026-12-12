import mongoose from 'mongoose';

const { Schema } = mongoose;

/* Learning time for one learner on one calendar day (in config.timeZone).
   `byCourse` maps a course id to seconds, so the time can be split later. */
const activityDaySchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  day: { type: String, required: true }, // "2026-12-12"
  seconds: { type: Number, default: 0 },
  byCourse: { type: Map, of: Number, default: {} },
});
activityDaySchema.index({ user: 1, day: 1 }, { unique: true });

export const ActivityDay = mongoose.model('ActivityDay', activityDaySchema);
