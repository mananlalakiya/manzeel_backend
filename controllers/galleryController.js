import GalleryItem from '../models/GalleryItem.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { serializeDocument } from '../utils/serialize.js';

export const getGallery = asyncHandler(async (req, res) => {
  const galleryItems = await GalleryItem.find().lean();
  res.json(galleryItems.map((item) => ({ id: String(item._id), ...item })));
});

export const createGalleryItem = asyncHandler(async (req, res) => {
  const created = await GalleryItem.create(req.body);
  res.status(201).json(serializeDocument(created));
});

export const deleteGalleryItem = asyncHandler(async (req, res) => {
  const deleted = await GalleryItem.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: 'Gallery item not found' });
  }

  res.json({ success: true });
});

export const updateGalleryItem = asyncHandler(async (req, res) => {
  const updated = await GalleryItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) {
    return res.status(404).json({ message: 'Gallery item not found' });
  }

  res.json(serializeDocument(updated));
});
