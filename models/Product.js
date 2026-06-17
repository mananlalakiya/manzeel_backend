import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    categoryId: { type: String, required: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
    photoUrl: { type: String, default: '', trim: true },
    origin: { type: String, default: '' },
    spec: { type: String, default: '' },
    packaging: { type: String, default: '' },
    status: { type: String, default: 'Active', trim: true }
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
