const pool = require('../config/db');

class ContactModel {
    // إضافة رسالة اتصال
    static async addMessage(userId, name, email, message) {
        const [result] = await pool.query(
            'INSERT INTO contacts (user_id, name, email, message) VALUES (?, ?, ?, ?)',
            [userId || null, name, email, message]
        );
        return result.insertId;
    }

    // جلب جميع الرسائل (للمشرف)
    static async getAllMessages() {
        const [rows] = await pool.query(`
            SELECT * FROM contacts 
            ORDER BY created_at DESC
        `);
        return rows;
    }
}

module.exports = ContactModel;