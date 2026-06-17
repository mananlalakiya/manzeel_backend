import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true, index: true },
    icon: { type: String, default: '' },
    image: { type: String, default: '' },
    count: { type: String, default: '' },
    desc: { type: String, default: '' },
    parentId: { type: String, default: null }
  },
  { timestamps: true }
);

export default mongoose.model('Category', categorySchema);
