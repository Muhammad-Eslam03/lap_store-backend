import express from 'express';
const router = express.Router();
import categoryController from '../controllers/categoryController.js';

router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);

export default router;