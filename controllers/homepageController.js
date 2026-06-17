import Setting from '../models/Setting.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { DEFAULT_HOMEPAGE } from '../config/defaultData.js';

const HOMEPAGE_KEY = 'homepage';

export const getHomepageContent = asyncHandler(async (req, res) => {
  const setting = await Setting.findOne({ key: HOMEPAGE_KEY }).lean();
  res.json({ ...DEFAULT_HOMEPAGE, ...(setting?.data || {}) });
});

export const updateHomepageContent = asyncHandler(async (req, res) => {
  const updated = await Setting.findOneAndUpdate(
    { key: HOMEPAGE_KEY },
    { key: HOMEPAGE_KEY, data: req.body || {} },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  ).lean();

  res.json(updated?.data || req.body || {});
});
