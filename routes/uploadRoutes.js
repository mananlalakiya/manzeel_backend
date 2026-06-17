import { Router } from 'express';
import { upload } from '../middleware/multer.js';
import { uploadImage } from '../controllers/uploadController.js';

const router = Router();

router.post('/image', upload.single('image'), uploadImage);

export default router;