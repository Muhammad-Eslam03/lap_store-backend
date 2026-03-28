const UserModel = require('../models/UserModel');
const jwt = require('jsonwebtoken');

class UserService {
    // تسجيل مستخدم جديد
    static async register(userData) {
        try {
            const { name, email, password, phone } = userData;
            
            // التحقق من وجود المستخدم
            const existingUser = await UserModel.getUserByEmail(email);
            if (existingUser) {
                return {
                    success: false,
                    message: 'Email already exists'
                };
            }
            
            // إنشاء المستخدم
            const userId = await UserModel.createUser({ name, email, password, phone });
            const user = await UserModel.getUserById(userId);
            
            // إنشاء JWT token
            const token = jwt.sign(
                { id: user.id, email: user.email },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRE }
            );
            
            return {
                success: true,
                data: {
                    user,
                    token
                },
                message: 'User registered successfully'
            };
        } catch (error) {
            throw new Error(`Error registering user: ${error.message}`);
        }
    }
    
    // تسجيل الدخول
    static async login(email, password) {
        try {
            // البحث عن المستخدم
            const user = await UserModel.getUserByEmail(email);
            if (!user) {
                return {
                    success: false,
                    message: 'Invalid credentials'
                };
            }
            
            // التحقق من كلمة المرور
            const isValidPassword = await UserModel.verifyPassword(password, user.password);
            if (!isValidPassword) {
                return {
                    success: false,
                    message: 'Invalid credentials'
                };
            }
            
            // إنشاء token
            const token = jwt.sign(
                { id: user.id, email: user.email },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRE }
            );
            
            // إزالة كلمة المرور
            const { password: _, ...userWithoutPassword } = user;
            
            return {
                success: true,
                data: {
                    user: userWithoutPassword,
                    token
                },
                message: 'Login successful'
            };
        } catch (error) {
            throw new Error(`Error logging in: ${error.message}`);
        }
    }
    
    // جلب بيانات المستخدم الحالي
    static async getCurrentUser(userId) {
        try {
            const user = await UserModel.getUserById(userId);
            if (!user) {
                return {
                    success: false,
                    message: 'User not found'
                };
            }
            
            return {
                success: true,
                data: user
            };
        } catch (error) {
            throw new Error(`Error fetching user: ${error.message}`);
        }
    }
}

module.exports = UserService;