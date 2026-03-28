const pool = require('../config/db');

class OrderItemModel {
    // إضافة عنصر للطلب
    static async addOrderItem(orderId, productId, quantity, price) {
        const [result] = await pool.query(
            'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
            [orderId, productId, quantity, price]
        );
        return result.insertId;
    }

    // جلب عناصر الطلب
    static async getOrderItems(orderId) {
        const [rows] = await pool.query(`
            SELECT oi.*, p.name, p.image 
            FROM order_items oi 
            JOIN products p ON oi.product_id = p.id 
            WHERE oi.order_id = ?
        `, [orderId]);
        return rows;
    }
}

module.exports = OrderItemModel;