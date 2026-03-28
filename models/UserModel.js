const pool = require('../config/db');
const bcrypt = require('bcryptjs');

class UserModel {
    // تسجيل مستخدم جديد
    static async createUser(userData) {
        const { name, email, password, phone } = userData;
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const [result] = await pool.query(
            'INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)',
            [name, email, hashedPassword, phone]
        );
        return result.insertId;
    }

    // البحث عن مستخدم بالبريد الإلكتروني
    static async getUserByEmail(email) {
        const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    }

    // البحث عن مستخدم بالـ ID
    static async getUserById(id) {
        const [rows] = await pool.query(
            'SELECT id, name, email, phone, created_at FROM users WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    // التحقق من كلمة المرور
    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }
}

module.exports = UserModel;