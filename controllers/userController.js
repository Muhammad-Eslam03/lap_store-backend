import UserService from '../services/userService.js';
import { validationResult } from 'express-validator';

const userController = {
    async register(req, res, next) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ success: false, errors: errors.array() });
            }

            const result = await UserService.register(req.body);
            if (!result.success) {
                return res.status(400).json(result);
            }
            res.status(201).json(result);
        } catch (error) {
            next(error);
        }
    },

    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            
            if (!email || !password) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Please provide email and password' 
                });
            }

            const result = await UserService.login(email, password);
            if (!result.success) {
                return res.status(401).json(result);
            }
            res.json(result);
        } catch (error) {
            next(error);
        }
    },

    async getCurrentUser(req, res, next) {
        try {
            const result = await UserService.getCurrentUser(req.user.id, req.user);
            if (!result.success) {
                return res.status(404).json(result);
            }
            res.json(result);
        } catch (error) {
            next(error);
        }
    }
};

export default userController;