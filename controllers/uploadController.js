import { asyncHandler } from '../middleware/asyncHandler.js';
import { uploadBufferToCloudinary } from '../config/cloudinary.js';

export const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No image file received.' });
  }

  const folder = req.body?.folder || 'manzeel';
  const result = await uploadBufferToCloudinary(req.file.buffer, {
    folder,
    resource_type: 'image'
  });

  res.status(201).json({
    url: result.secure_url,
    secureUrl: result.secure_url,
    publicId: result.public_id,
    originalName: req.file.originalname,
    width: result.width,
    height: result.height
  });
});