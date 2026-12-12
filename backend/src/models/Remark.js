import mongoose from 'mongoose';

const { Schema } = mongoose;

/* A note on the Remarks feedback wall */
const remarkSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: Schema.Types.ObjectId, ref: 'Course' },
  energy: { type: Number, required: true, min: 1, max: 5 },
  topic: { type: String, required: true },
  tags: [String],
  text: { type: String, required: true, maxlength: 280 },
  plusOnes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: { createdAt: true, updatedAt: false } });
remarkSchema.index({ createdAt: -1 });

export const Remark = mongoose.model('Remark', remarkSchema);
