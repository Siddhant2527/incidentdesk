import mongoose from 'mongoose';

const { ObjectId } = mongoose.Schema.Types;

const activitySchema = new mongoose.Schema(
  {
    incident: { type: ObjectId, ref: 'Incident', required: true, index: true },
    author: { type: ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['comment', 'status_change', 'assignment'], required: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Activity', activitySchema);
