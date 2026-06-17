import multer from 'multer';

const storage = multer.memoryStorage();

const fileFilter = (req, file, callback) => {
  if (file.mimetype && file.mimetype.startsWith('image/')) {
    callback(null, true);
    return;
  }

  callback(new Error('Only image uploads are supported.'));
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }
});