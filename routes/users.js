import express from 'express';
const router = express.Router();
import userController from '../controllers/userController.js';
import { body } from 'express-validator';
import auth from '../middleware/auth.js';

const registerValidation = [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('phone').optional().isMobilePhone().withMessage('Please provide a valid phone number')
];

router.post('/register', registerValidation, userController.register);
router.post('/login', userController.login);
router.get('/me', auth, userController.getCurrentUser);

export default router;