import mongoose from 'mongoose';
const ref = { type: mongoose.Schema.Types.ObjectId, ref: 'User' };
export default mongoose.model('Document', new mongoose.Schema({
  title: { type: String, default: 'Untitled document', trim: true, maxlength: 120 },
  content: { type: String, default: '' },
  owner: { ...ref, required: true, index: true },
  sharedWith: [ref],
}, { timestamps: true }));
