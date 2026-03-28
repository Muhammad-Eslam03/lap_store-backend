const pool = require('../config/db');

class ProductModel {
    // جلب جميع المنتجات مع اسم التصنيف
    static async getAllProducts() {
        const [rows] = await pool.query(`
            SELECT p.*, c.name as category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.id 
            ORDER BY p.created_at DESC
        `);
        return rows;
    }

    // جلب منتج بواسطة ID
    static async getProductById(id) {
        const [rows] = await pool.query(`
            SELECT p.*, c.name as category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.id 
            WHERE p.id = ?
        `, [id]);
        return rows[0];
    }

    // جلب منتجات حسب التصنيف
    static async getProductsByCategory(categoryId) {
        const [rows] = await pool.query(`
            SELECT * FROM products 
            WHERE category_id = ?
            ORDER BY created_at DESC
        `, [categoryId]);
        return rows;
    }

    // إضافة منتج جديد
    static async createProduct(productData) {
        const { name, description, price, image, stock, category_id } = productData;
        const [result] = await pool.query(
            'INSERT INTO products (name, description, price, image, stock, category_id) VALUES (?, ?, ?, ?, ?, ?)',
            [name, description, price, image, stock, category_id]
        );
        return result.insertId;
    }

    // تحديث منتج
    static async updateProduct(id, productData) {
        const { name, description, price, image, stock, category_id } = productData;
        const [result] = await pool.query(
            'UPDATE products SET name=?, description=?, price=?, image=?, stock=?, category_id=? WHERE id=?',
            [name, description, price, image, stock, category_id, id]
        );
        return result.affectedRows;
    }

    // حذف منتج
    static async deleteProduct(id) {
        const [result] = await pool.query('DELETE FROM products WHERE id=?', [id]);
        return result.affectedRows;
    }

    // تحديث المخزون
    static async updateStock(id, quantity) {
        const [result] = await pool.query(
            'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',
            [quantity, id, quantity]
        );
        return result.affectedRows;
    }
}

module.exports = ProductModel;