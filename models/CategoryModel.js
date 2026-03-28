const pool = require('../config/db');

class CategoryModel {
    // جلب جميع التصنيفات
    static async getAllCategories() {
        const [rows] = await pool.query('SELECT * FROM categories ORDER BY name');
        return rows;
    }

    // جلب تصنيف بالـ ID
    static async getCategoryById(id) {
        const [rows] = await pool.query('SELECT * FROM categories WHERE id = ?', [id]);
        return rows[0];
    }
}

module.exports = CategoryModel;