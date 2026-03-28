const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { body } = require('express-validator');
const auth = require('../middleware/auth');

const contactValidation = [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('message').notEmpty().withMessage('Message is required')
];

// Public route
router.post('/', contactValidation, contactController.addMessage);

// Admin only route
router.get('/', auth, contactController.getAllMessages);

module.exports = router;