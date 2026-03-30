import express from 'express';
const router = express.Router();
import productController from '../controllers/productController.js';
import { body } from 'express-validator';
import auth from '../middleware/auth.js';

const productValidation = [
    body('name').notEmpty().withMessage('Name is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('stock').isInt({ min: 0 }).withMessage('Stock must be a positive integer')
];


router.get('/', productController.getAllProducts);
router.get('/category/:categoryId', productController.getProductsByCategory);
router.get('/:id', productController.getProductById);


router.post('/', auth, productValidation, productController.createProduct);
router.put('/:id', auth, productValidation, productController.updateProduct);
router.delete('/:id', auth, productController.deleteProduct);

export default router;