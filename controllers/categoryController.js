import Category from '../models/Category.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { createUniqueSlug } from '../utils/slugify.js';
import { serializeDocument } from '../utils/serialize.js';

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().lean();
  res.json(categories.map((category) => ({ id: String(category._id), ...category })));
});

export const getCategoryBySlug = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ slug: req.params.slug }).lean();
  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }

  res.json({ id: String(category._id), ...category });
});

export const createCategory = asyncHandler(async (req, res) => {
  const payload = req.body || {};
  const slug = await createUniqueSlug(Category, payload.slug || payload.name);

  const created = await Category.create({
    ...payload,
    slug,
    parentId: payload.parentId || null
  });

  res.status(201).json(serializeDocument(created));
});

export const updateCategory = asyncHandler(async (req, res) => {
  const existing = await Category.findById(req.params.id);
  if (!existing) {
    return res.status(404).json({ message: 'Category not found' });
  }

  const payload = req.body || {};
  const slug = await createUniqueSlug(Category, payload.slug || payload.name || existing.name, existing._id);

  existing.set({
    ...payload,
    slug,
    parentId: payload.parentId ?? existing.parentId ?? null
  });

  await existing.save();
  res.json(serializeDocument(existing));
});

export const deleteCategory = asyncHandler(async (req, res) => {
  const result = await Category.findByIdAndDelete(req.params.id);
  if (!result) {
    return res.status(404).json({ message: 'Category not found' });
  }

  res.json({ success: true });
});
