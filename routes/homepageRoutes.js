import { Router } from 'express';
import { getHomepageContent, updateHomepageContent } from '../controllers/homepageController.js';

const router = Router();

router.route('/').get(getHomepageContent).put(updateHomepageContent);

export default router;
