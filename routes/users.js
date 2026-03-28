const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { body } = require('express-validator');
const auth = require('../middleware/auth');

const registerValidation = [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('phone').optional().isMobilePhone().withMessage('Please provide a valid phone number')
];

router.post('/register', registerValidation, userController.register);
router.post('/login', userController.login);
router.get('/me', auth, userController.getCurrentUser);

module.exports = router;