import { Router } from 'express';
import {
  createCategory,
  deleteCategory,
  getCategories,
  getCategoryBySlug,
  updateCategory
} from '../controllers/categoryController.js';

const router = Router();

router.route('/').get(getCategories).post(createCategory);
router.route('/slug/:slug').get(getCategoryBySlug);
router.route('/:id').put(updateCategory).delete(deleteCategory);

export default router;
