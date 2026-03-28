const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { body } = require('express-validator');
const auth = require('../middleware/auth');

// Validation rules
const productValidation = [
    body('name').notEmpty().withMessage('Name is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('stock').isInt({ min: 0 }).withMessage('Stock must be a positive integer')
];

// Public routes
router.get('/', productController.getAllProducts);
router.get('/category/:categoryId', productController.getProductsByCategory);
router.get('/:id', productController.getProductById);

// Admin only routes
router.post('/', auth, productValidation, productController.createProduct);
router.put('/:id', auth, productValidation, productController.updateProduct);
router.delete('/:id', auth, productController.deleteProduct);

module.exports = router;