const ContactService = require('../services/contactService');
const { validationResult } = require('express-validator');

const contactController = {
    async addMessage(req, res, next) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ success: false, errors: errors.array() });
            }
            
            const { name, email, message } = req.body;
            const userId = req.user ? req.user.id : null;
            
            const result = await ContactService.addMessage(userId, name, email, message);
            res.status(201).json(result);
        } catch (error) {
            next(error);
        }
    },
    
    async getAllMessages(req, res, next) {
        try {
            const result = await ContactService.getAllMessages();
            res.json(result);
        } catch (error) {
            next(error);
        }
    }
};

module.exports = contactController;