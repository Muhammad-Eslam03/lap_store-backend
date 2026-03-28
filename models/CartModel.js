const pool = require('../config/db');

class CartModel {
    // جلب سلة المستخدم
    static async getCartByUser(userId) {
        const [rows] = await pool.query(`
            SELECT c.*, p.name, p.price, p.image 
            FROM cart c 
            JOIN products p ON c.product_id = p.id 
            WHERE c.user_id = ?
            ORDER BY c.id DESC
        `, [userId]);
        return rows;
    }

    // إضافة منتج للسلة
    static async addToCart(userId, productId, quantity) {
        // التحقق إذا كان المنتج موجود بالفعل
        const [existing] = await pool.query(
            'SELECT * FROM cart WHERE user_id = ? AND product_id = ?',
            [userId, productId]
        );

        if (existing.length > 0) {
            // تحديث الكمية
            const [result] = await pool.query(
                'UPDATE cart SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?',
                [quantity, userId, productId]
            );
            return result.affectedRows;
        } else {
            // إضافة جديدة
            const [result] = await pool.query(
                'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)',
                [userId, productId, quantity]
            );
            return result.insertId;
        }
    }

    // تحديث كمية منتج في السلة
    static async updateCartItem(userId, productId, quantity) {
        const [result] = await pool.query(
            'UPDATE cart SET quantity = ? WHERE user_id = ? AND product_id = ?',
            [quantity, userId, productId]
        );
        return result.affectedRows;
    }

    // حذف منتج من السلة
    static async removeFromCart(userId, productId) {
        const [result] = await pool.query(
            'DELETE FROM cart WHERE user_id = ? AND product_id = ?',
            [userId, productId]
        );
        return result.affectedRows;
    }

    // تفريغ السلة
    static async clearCart(userId) {
        const [result] = await pool.query('DELETE FROM cart WHERE user_id = ?', [userId]);
        return result.affectedRows;
    }

    // حساب إجمالي السلة
    static async getCartTotal(userId) {
        const [rows] = await pool.query(`
            SELECT SUM(p.price * c.quantity) as total 
            FROM cart c 
            JOIN products p ON c.product_id = p.id 
            WHERE c.user_id = ?
        `, [userId]);
        return rows[0].total || 0;
    }
}

module.exports = CartModel;