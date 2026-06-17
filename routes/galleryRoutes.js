import { Router } from 'express';
import { createGalleryItem, deleteGalleryItem, getGallery, updateGalleryItem } from '../controllers/galleryController.js';

const router = Router();

router.route('/').get(getGallery).post(createGalleryItem);
router.route('/:id').put(updateGalleryItem).delete(deleteGalleryItem);

export default router;
