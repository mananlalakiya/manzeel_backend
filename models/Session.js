import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    email: { type: String, required: true },
    createdAt: { type: Date, default: Date.now, expires: 86400 } // Expires automatically after 24 hours
  }
);

export default mongoose.model('Session', sessionSchema);
