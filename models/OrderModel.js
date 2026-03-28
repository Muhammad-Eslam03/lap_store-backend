const pool = require('../config/db');

class OrderModel {
    // إنشاء طلب جديد
    static async createOrder(userId, totalPrice, status = 'pending') {
        const [result] = await pool.query(
            'INSERT INTO orders (user_id, total_price, status) VALUES (?, ?, ?)',
            [userId, totalPrice, status]
        );
        return result.insertId;
    }

    // جلب جميع طلبات المستخدم
    static async getUserOrders(userId) {
        const [rows] = await pool.query(`
            SELECT * FROM orders 
            WHERE user_id = ? 
            ORDER BY created_at DESC
        `, [userId]);
        return rows;
    }

    // جلب طلب محدد
    static async getOrderById(orderId, userId) {
        const [rows] = await pool.query(
            'SELECT * FROM orders WHERE id = ? AND user_id = ?',
            [orderId, userId]
        );
        return rows[0];
    }

    // تحديث حالة الطلب
    static async updateOrderStatus(orderId, status) {
        const [result] = await pool.query(
            'UPDATE orders SET status = ? WHERE id = ?',
            [status, orderId]
        );
        return result.affectedRows;
    }
}

module.exports = OrderModel;