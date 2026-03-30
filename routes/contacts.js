import express from 'express';
const router = express.Router();
import contactController from '../controllers/contactController.js';
import { body } from 'express-validator';
import auth from '../middleware/auth.js';

const contactValidation = [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('message').notEmpty().withMessage('Message is required')
];

router.post('/', contactValidation, contactController.addMessage);

router.get('/', auth, contactController.getAllMessages);

export default router;