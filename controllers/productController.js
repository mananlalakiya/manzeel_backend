import Product from '../models/Product.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { serializeDocument } from '../utils/serialize.js';

export const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().lean();
  res.json(products.map((product) => ({ id: String(product._id), ...product })));
});

export const createProduct = asyncHandler(async (req, res) => {
  const created = await Product.create({
    ...req.body,
    status: req.body?.status || 'Active'
  });

  res.status(201).json(serializeDocument(created));
});

export const updateProduct = asyncHandler(async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.json(serializeDocument(updated));
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const deleted = await Product.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.json({ success: true });
});
