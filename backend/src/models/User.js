import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  // stored lower-case, so "Asha_K" and "asha_k" are the same username
  username: { type: String, required: true, lowercase: true, trim: true, unique: true },
  email: { type: String, required: true, lowercase: true, trim: true, unique: true },
  passwordHash: { type: String, required: true, select: false },
  // last activity heartbeat, used to add up learning time (services/activity.js)
  lastBeatAt: { type: Date, select: false },
}, { timestamps: true });

/* What the API is allowed to show about a user */
userSchema.methods.toPublic = function toPublic() {
  return { id: this.id, name: this.name, username: this.username, email: this.email };
};

export const User = mongoose.model('User', userSchema);
