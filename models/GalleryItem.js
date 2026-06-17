import mongoose from 'mongoose';

const galleryItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, default: '' },
    url: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

export default mongoose.model('GalleryItem', galleryItemSchema);
